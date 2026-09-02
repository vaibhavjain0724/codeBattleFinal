import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Swords, Plus, Search, Zap, Users, Shield, Trophy, LogIn, CheckCircle, Clock, Sparkles, ArrowRight, Flame, RefreshCw, Hash, Ban } from 'lucide-react';
import socket from '../socket';
import api from '../api/axios';
import { radius } from '../design-tokens';

export default function Battles() {
  const [isSearching, setIsSearching] = useState(false);
  const [rooms, setRooms] = useState([]);
  const [notification, setNotification] = useState(null);
  const [isBanned, setIsBanned] = useState(false);
  const [banReason, setBanReason] = useState('');

  // Room config for creation
  const [difficulty, setDifficulty] = useState('medium');
  const [questionCount, setQuestionCount] = useState(1);

  // Join by ID
  const [joinRoomId, setJoinRoomId] = useState('');

  // Lobby state — the room current user is inside (waiting for battle to start)
  const [lobbyRoom, setLobbyRoom] = useState(null);
  const [readyPlayers, setReadyPlayers] = useState([]);
  const [isReady, setIsReady] = useState(false);

  // Matchmaking state
  const [matchmakingDifficulty, setMatchmakingDifficulty] = useState('any');
  const [searchTimer, setSearchTimer] = useState(0);
  const searchIntervalRef = useRef(null);

  const navigate = useNavigate();

  const wobblySm = { borderRadius: radius.wobblySm };
  const wobblyMd = { borderRadius: radius.wobblyMd };

  // ── Resolve the current user's ID ─────────────────────────────────────────
  const getUserId = () => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        if (payload?.userId) return payload.userId;
        if (payload?.id) return payload.id;
      } catch (e) { /* ignore */ }
    }
    return localStorage.getItem("userId") || socket?.id || `user-${Math.floor(Math.random() * 10000)}`;
  };

  const userId = getUserId();

  // ── Notification helper ───────────────────────────────────────────────────
  const showNotification = (msg, isError = false) => {
    setNotification({ msg, isError });
    setTimeout(() => setNotification(null), 4000);
  };

  // ── On mount: clear stale currentRoom + check ban status ──────────────────────────
  useEffect(() => {
    // Always clear stale room data on entering the battles page
    localStorage.removeItem("currentRoom");
    localStorage.removeItem("battleData");

    socket.emit("requestRooms");

    // Check if user is banned
    api.get('/api/users/me').then(res => {
      if (res.data?.battleBanned) {
        setIsBanned(true);
        setBanReason(res.data.banReason || 'High suspicion score');
      }
    }).catch(() => {});
  }, []);

  // ── forceClearRoom: server tells us to clear stale localStorage (after disconnect) ──
  useEffect(() => {
    const onForceClear = () => {
      localStorage.removeItem("currentRoom");
      localStorage.removeItem("battleData");
      setLobbyRoom(null);
      setReadyPlayers([]);
      setIsReady(false);
    };
    socket.on("forceClearRoom", onForceClear);
    return () => socket.off("forceClearRoom", onForceClear);
  }, []);

  // ── Socket listeners ──────────────────────────────────────────────────────
  useEffect(() => {
    // Live list of all active rooms
    const onRoomsUpdated = (data) => {
      setRooms(data || []);
      // Keep lobby in sync if user is in a room
      if (lobbyRoom) {
        const updated = data.find(r => r.roomId === lobbyRoom.roomId);
        if (updated) setLobbyRoom(updated);
      }
    };

    // User just created a room → enter lobby
    const onRoomCreated = (room) => {
      showNotification(`Room created! Share ID: ${room.roomId}`);
      localStorage.setItem("currentRoom", room.roomId);
      setLobbyRoom(room);
      setReadyPlayers([]);
      setIsReady(false);
    };

    // Someone joined the room
    const onRoomJoined = (room) => {
      // If current user is in this room, update lobby
      if (room.players.includes(userId)) {
        localStorage.setItem("currentRoom", room.roomId);
        setLobbyRoom(room);
        setReadyPlayers([]);
        setIsReady(false);

        if (room.players[room.players.length - 1] === userId) {
          showNotification("Joined room! Mark yourself ready to start.");
        } else {
          showNotification("Opponent joined your room!");
        }
      }
    };

    // Ready state update from server
    const onReadyUpdate = ({ readyPlayers: rp }) => {
      setReadyPlayers(rp);
    };

    // Matchmaking events
    const onMatchSearching = () => {
      setIsSearching(true);
      showNotification("Entered matchmaking pool. Searching for opponent...");
    };

    const onMatchCancelled = () => {
      setIsSearching(false);
      setSearchTimer(0);
      clearInterval(searchIntervalRef.current);
      showNotification("Matchmaking cancelled.");
    };

    // Battle started — navigate both players to battle page
    const onBattleStarted = ({ problems, startTime, endTime, roomId }) => {
      setIsSearching(false);
      setSearchTimer(0);
      clearInterval(searchIntervalRef.current);
      localStorage.setItem("battleData", JSON.stringify({ problems, startTime, endTime, roomId }));
      navigate(`/battle/${roomId}`);
    };

    const onError = (errMsg) => {
      setIsSearching(false);
      setSearchTimer(0);
      clearInterval(searchIntervalRef.current);
      showNotification(`${errMsg}`, true);
    };

    socket.on("roomsUpdated", onRoomsUpdated);
    socket.on("roomCreated", onRoomCreated);
    socket.on("roomJoined", onRoomJoined);
    socket.on("playerReadyUpdate", onReadyUpdate);
    socket.on("matchSearching", onMatchSearching);
    socket.on("matchCancelled", onMatchCancelled);
    socket.on("battleStarted", onBattleStarted);
    socket.on("error", onError);

    return () => {
      socket.off("roomsUpdated", onRoomsUpdated);
      socket.off("roomCreated", onRoomCreated);
      socket.off("roomJoined", onRoomJoined);
      socket.off("playerReadyUpdate", onReadyUpdate);
      socket.off("matchSearching", onMatchSearching);
      socket.off("matchCancelled", onMatchCancelled);
      socket.off("battleStarted", onBattleStarted);
      socket.off("error", onError);
      clearInterval(searchIntervalRef.current);
    };
  }, [lobbyRoom, userId]);

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handleCreateRoom = () => {
    socket.emit("createRoom", { userId, difficulty, questionCount });
  };

  const handleJoinRoom = (roomId) => {
    socket.emit("joinRoom", { roomId, userId });
  };

  const handleJoinById = () => {
    const trimmed = joinRoomId.trim();
    if (!trimmed) {
      showNotification("Please enter a room ID", true);
      return;
    }
    socket.emit("joinRoom", { roomId: trimmed, userId });
    setJoinRoomId('');
  };

  const handleReady = () => {
    if (!lobbyRoom || isReady) return;
    setIsReady(true);
    socket.emit("playerReady", { roomId: lobbyRoom.roomId, userId });
  };

  const handleLeaveLobby = () => {
    localStorage.removeItem("currentRoom");
    localStorage.removeItem("battleData");
    setLobbyRoom(null);
    setReadyPlayers([]);
    setIsReady(false);
  };

  const handleFindMatch = () => {
    setIsSearching(true);
    setSearchTimer(0);
    clearInterval(searchIntervalRef.current);
    searchIntervalRef.current = setInterval(() => {
      setSearchTimer(prev => prev + 1);
    }, 1000);
    socket.emit("findMatch", { userId, difficulty: matchmakingDifficulty });
  };

  const handleCancelMatch = () => {
    setIsSearching(false);
    setSearchTimer(0);
    clearInterval(searchIntervalRef.current);
    socket.emit("cancelMatchmaking", { userId });
  };

  const formatSearchTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleRefreshRooms = () => {
    socket.emit("requestRooms");
  };

  const toast = notification && (
    <div
      className={`fixed top-20 right-8 z-50 p-4 card ${notification.isError ? 'badge-hot' : 'badge-neon'}`}
      style={{ padding: '12px 16px', fontFamily: 'var(--font-ui)', fontSize: '0.95rem', animation: 'enter-up 0.3s ease', ...wobblySm }}
    >
      {notification.msg}
    </div>
  );

  const diffBadge = (d) => d === 'easy' ? 'badge-easy' : d === 'medium' ? 'badge-medium' : 'badge-hard';

  // ══ BAN WALL ══════════════════════════════════════════════════════════════
  if (isBanned) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 page-enter">
        {toast}
        <div className="card p-10 max-w-md w-full text-center" style={{ ...wobblyMd }}>
          <div className="icon-circle w-16 h-16 mx-auto mb-6" style={{ color: 'var(--accent)' }}>
            <Ban className="w-10 h-10" strokeWidth={2.5} />
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: 8 }}>
            Battle access <span style={{ color: 'var(--accent)' }}>restricted</span>
          </h2>
          <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-3)', fontSize: '0.95rem', marginBottom: 24, lineHeight: 1.6 }}>
            Your account has been banned from battles due to suspicious activity detected by our anti-cheat system.
          </p>
          <div className="badge badge-hot" style={{ display: 'block', padding: 16, marginBottom: 24, textAlign: 'left' }}>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-3)', marginBottom: 4 }}>Ban reason</p>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.95rem', color: 'var(--accent)' }}>{banReason}</p>
          </div>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-4)' }}>
            To appeal this ban, contact an admin with code <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-3)' }}>codebattle2026</span> via the admin panel.
          </p>
        </div>
      </div>
    );
  }

  // ══ LOBBY VIEW ════════════════════════════════════════════════════════════
  if (lobbyRoom) {
    const opponentId = lobbyRoom.players.find(p => p !== userId);
    const bothReady = readyPlayers.length === 2;

    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 page-enter">
        {toast}

        <div className="card p-10 max-w-xl w-full text-center" style={{ ...wobblyMd }}>
          <div className="icon-circle w-14 h-14 mx-auto mb-6" style={{ color: 'var(--secondary)' }}>
            <Shield className="w-8 h-8" strokeWidth={2.5} />
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: 4 }}>
            Battle lobby
          </h2>
          <p className="badge" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', marginBottom: 32 }}>
            Room: {lobbyRoom.roomId}
          </p>

          {/* Room settings */}
          <div className="flex justify-center gap-3 mb-8">
            <div className="card" style={{ padding: '12px 20px', ...wobblySm }}>
              <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-3)', marginBottom: 4 }}>Difficulty</p>
              <p className={`badge ${diffBadge(lobbyRoom.difficulty)}`} style={{ fontSize: '0.9rem', textTransform: 'capitalize' }}>{lobbyRoom.difficulty}</p>
            </div>
            <div className="card" style={{ padding: '12px 20px', ...wobblySm }}>
              <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-3)', marginBottom: 4 }}>Questions</p>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--text-1)', fontSize: '0.95rem' }}>{lobbyRoom.questionCount}</p>
            </div>
          </div>

          {/* Players */}
          <div className="space-y-3 mb-8">
            {lobbyRoom.players.map((pid, i) => {
              const isCurrentUser = pid === userId;
              const playerReady = readyPlayers.includes(pid);
              return (
                <div key={pid} className="card flex items-center justify-between px-5 py-3.5"
                  style={{
                    ...wobblySm,
                    borderColor: playerReady ? 'var(--secondary)' : 'var(--border)',
                    background: playerReady ? 'rgba(45, 93, 161, 0.06)' : 'var(--bg-raised)',
                  }}>
                  <div className="flex items-center gap-3">
                    <div style={{
                      width: 10, height: 10, borderRadius: '50%',
                      background: playerReady ? 'var(--secondary)' : 'var(--bg-inset)',
                      border: '2px solid var(--border)',
                    }} />
                    <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 400, color: 'var(--text-1)', fontSize: '0.95rem' }}>
                      {isCurrentUser ? 'You' : 'Opponent'}
                    </span>
                    {i === 0 && <span className="badge badge-neon" style={{ fontSize: '0.75rem' }}>Host</span>}
                  </div>
                  <span style={{
                    fontFamily: 'var(--font-ui)', fontSize: '0.9rem',
                    color: playerReady ? 'var(--secondary)' : 'var(--text-3)',
                  }}>
                    {playerReady ? '✓ Ready' : 'Waiting...'}
                  </span>
                </div>
              );
            })}

            {lobbyRoom.players.length < 2 && (
              <div className="flex items-center justify-center card px-5 py-3.5"
                style={{ borderStyle: 'dashed', color: 'var(--text-3)', fontFamily: 'var(--font-ui)', fontSize: '0.9rem', ...wobblySm }}>
                <Clock className="w-4 h-4 mr-2" strokeWidth={2.5} />
                Waiting for opponent to join...
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            <button onClick={handleLeaveLobby} className="btn-secondary flex-1" style={{ padding: '10px 16px', fontSize: '0.95rem', minHeight: 'auto', ...wobblySm }}>
              Leave
            </button>
            <button
              onClick={handleReady}
              disabled={isReady || lobbyRoom.players.length < 2}
              className={isReady || lobbyRoom.players.length < 2 ? 'btn-secondary flex-1' : 'btn-primary flex-1'}
              style={{ padding: '10px 16px', fontSize: '0.95rem', minHeight: 'auto', opacity: isReady || lobbyRoom.players.length < 2 ? 0.6 : 1, cursor: isReady || lobbyRoom.players.length < 2 ? 'not-allowed' : 'pointer', ...wobblySm }}
            >
              <CheckCircle className="w-4.5 h-4.5" strokeWidth={2.5} />
              {isReady ? 'Ready!' : bothReady ? 'Starting...' : 'Ready up'}
            </button>
          </div>

          {bothReady && (
            <p style={{ marginTop: 16, color: 'var(--secondary)', fontFamily: 'var(--font-ui)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <Flame className="w-4 h-4" strokeWidth={2.5} />
              Both players ready — starting battle...
            </p>
          )}
        </div>
      </div>
    );
  }

  // ══ MAIN BATTLES VIEW ════════════════════════════════════════════════════
  return (
    <div className="page-wrap page-enter" style={{ maxWidth: 1152 }}>
      {toast}

      {/* Header */}
      <div className="mb-12 text-center">
        <div className="section-label mx-auto" style={{ width: 'fit-content' }}>Competitive</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, color: 'var(--text-1)', marginBottom: 16 }}>
          1v1 <span style={{ color: 'var(--accent)' }}>Battles</span> arena
        </h1>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: '1.1rem', color: 'var(--text-3)', maxWidth: 640, margin: '0 auto' }}>
          Prove your algorithmic dominance. Challenge opponents in real-time coding duels.
        </p>
      </div>

      {/* Action cards */}
      <div className="grid md:grid-cols-2 gap-6 mb-10 max-w-4xl mx-auto w-full">
        {/* Ranked Matchmaking */}
        <div className="card p-8 flex flex-col items-center justify-center text-center" style={{ ...wobblyMd }}>
          <div className="icon-circle w-20 h-20 mb-6" style={{ color: 'var(--accent)', background: isSearching ? 'var(--bg-postit)' : 'var(--bg-raised)' }}>
            {isSearching ? <span className="sketch-spinner" style={{ width: 32, height: 32, borderWidth: 3 }} /> : <Zap className="w-8 h-8" strokeWidth={2.5} />}
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: 8 }}>Ranked matchmaking</h2>
          <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-3)', marginBottom: 16, fontSize: '0.95rem' }}>
            {isSearching ? `Searching for opponent... (${formatSearchTime(searchTimer)})` : 'Find an opponent in real-time and battle for rating points.'}
          </p>

          {/* Difficulty selector for Matchmaking */}
          {!isSearching && (
            <div className="w-full mb-6 text-left">
              <label style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-3)', display: 'block', marginBottom: 8 }}>Preferred Difficulty</label>
              <div className="flex gap-2">
                {['any', 'easy', 'medium', 'hard'].map(d => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setMatchmakingDifficulty(d)}
                    className={matchmakingDifficulty === d ? `btn-primary flex-1 badge ${d === 'any' ? 'badge-neon' : diffBadge(d)}` : 'btn-secondary flex-1'}
                    style={{ padding: '8px 10px', fontSize: '0.85rem', minHeight: 'auto', textTransform: 'capitalize', ...wobblySm }}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          )}

          {isSearching ? (
            <button
              onClick={handleCancelMatch}
              className="btn-secondary w-full"
              style={{ padding: '12px 16px', fontSize: '1rem', minHeight: 'auto', ...wobblySm }}
            >
              Cancel search
            </button>
          ) : (
            <button
              onClick={handleFindMatch}
              className="btn-danger w-full"
              style={{ padding: '12px 16px', fontSize: '1rem', minHeight: 'auto', ...wobblySm }}
            >
              <Search className="w-4 h-4" strokeWidth={2.5} /> Find match
            </button>
          )}
        </div>

        {/* Custom Room */}
        <div className="card p-8 flex flex-col items-center text-center" style={{ ...wobblyMd }}>
          <div className="icon-circle w-20 h-20 mb-6" style={{ color: 'var(--secondary)' }}>
            <Shield className="w-8 h-8" strokeWidth={2.5} />
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: 8 }}>Custom room</h2>
          <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-3)', marginBottom: 20, fontSize: '0.95rem' }}>Create a private arena and configure your battle.</p>

          <div className="w-full mb-3 text-left">
            <label style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-3)', display: 'block', marginBottom: 8 }}>Difficulty</label>
            <div className="flex gap-2">
              {['easy', 'medium', 'hard'].map(d => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={difficulty === d ? `btn-primary flex-1 badge ${diffBadge(d)}` : 'btn-secondary flex-1'}
                  style={{ padding: '8px 12px', fontSize: '0.9rem', minHeight: 'auto', textTransform: 'capitalize', ...wobblySm }}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full mb-6 text-left">
            <label style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-3)', display: 'block', marginBottom: 8 }}>Questions</label>
            <div className="flex gap-2">
              {[1, 2, 3].map(n => (
                <button
                  key={n}
                  onClick={() => setQuestionCount(n)}
                  className={questionCount === n ? 'btn-primary flex-1' : 'btn-secondary flex-1'}
                  style={{ padding: '8px 12px', fontSize: '0.9rem', minHeight: 'auto', ...wobblySm }}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <button onClick={handleCreateRoom} className="btn-primary w-full" style={{ padding: '12px 16px', fontSize: '1rem', minHeight: 'auto', ...wobblySm }}>
            <Plus className="w-4 h-4" strokeWidth={2.5} /> Create room
          </button>
        </div>
      </div>

      {/* Join Room by ID */}
      <div className="max-w-4xl mx-auto w-full mb-10">
        <div className="card p-6" style={{ ...wobblyMd }}>
          <div className="flex items-center gap-2.5 mb-4">
            <div className="icon-circle w-8 h-8" style={{ color: 'var(--secondary)' }}>
              <Hash className="w-4 h-4" strokeWidth={2.5} />
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-1)' }}>Join room by ID</h3>
          </div>
          <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-3)', fontSize: '0.9rem', marginBottom: 16 }}>Have a room code from a friend? Enter it below to join their battle.</p>
          <div className="flex gap-3">
            <input
              type="text"
              value={joinRoomId}
              onChange={(e) => setJoinRoomId(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleJoinById(); }}
              placeholder="Enter room ID (e.g. a1b2c3)"
              className="input-field flex-1"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', ...wobblySm }}
            />
            <button onClick={handleJoinById} className="btn-primary shrink-0" style={{ padding: '10px 20px', fontSize: '0.95rem', minHeight: 'auto', ...wobblySm }}>
              <LogIn className="w-4 h-4" strokeWidth={2.5} /> Join
            </button>
          </div>
        </div>
      </div>

      {/* Active Rooms */}
      <div className="max-w-4xl mx-auto w-full mb-10">
        <div className="flex items-center justify-between mb-6">
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-1)', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="icon-circle w-8 h-8" style={{ color: 'var(--secondary)' }}>
              <Users className="w-4 h-4" strokeWidth={2.5} />
            </div>
            Active open rooms
          </h3>
          <div className="flex items-center gap-2">
            <button
              onClick={handleRefreshRooms}
              className="btn-secondary"
              style={{ padding: '6px 12px', fontSize: '0.8rem', minHeight: 'auto', ...wobblySm }}
              title="Refresh rooms"
            >
              <RefreshCw className="w-3 h-3" strokeWidth={2.5} /> Refresh
            </button>
            <span className="badge" style={{ fontSize: '0.8rem' }}>{rooms.length} rooms</span>
          </div>
        </div>

        <div className="space-y-3">
          {rooms.length === 0 ? (
            <div className="card p-10 text-center" style={{ ...wobblyMd }}>
              <div className="icon-circle w-14 h-14 mx-auto mb-4" style={{ color: 'var(--text-4)' }}>
                <Swords className="w-6 h-6" strokeWidth={2.5} />
              </div>
              <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-3)', marginBottom: 4 }}>No active rooms</p>
              <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-4)', fontSize: '0.9rem' }}>Create one above or join by room ID!</p>
            </div>
          ) : (
            rooms.map((room) => {
              const isFull = room.players.length >= 2;
              const inRoom = room.players.includes(userId);
              const isHost = room.host === userId;

              return (
                <div key={room.roomId} className="card flex flex-col sm:flex-row items-center justify-between p-4 gap-4"
                  style={{ ...wobblySm, borderColor: isHost ? 'var(--secondary)' : 'var(--border)' }}>
                  <div className="flex items-center gap-4">
                    <div className="icon-circle w-11 h-11" style={{ color: 'var(--text-3)' }}>
                      <Swords className="w-4.5 h-4.5" strokeWidth={2.5} />
                    </div>
                    <div>
                      <h4 style={{ fontFamily: 'var(--font-ui)', fontWeight: 400, color: 'var(--text-1)', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>{room.roomId}</span>
                        {isHost && <span className="badge badge-neon" style={{ fontSize: '0.7rem' }}>Your room</span>}
                      </h4>
                      <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 }}>
                        <span className={`badge ${diffBadge(room.difficulty)}`} style={{ fontSize: '0.75rem', textTransform: 'capitalize' }}>{room.difficulty}</span>
                        <span>·</span>
                        <span>{room.questionCount} question{room.questionCount > 1 ? 's' : ''}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="text-center">
                      <span style={{
                        fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 700,
                        color: isFull ? 'var(--accent)' : 'var(--secondary)',
                      }}>
                        {room.players.length}/2
                      </span>
                      <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.75rem', color: 'var(--text-4)', textTransform: 'capitalize', marginTop: 2 }}>{room.status}</div>
                    </div>

                    {inRoom ? (
                      <button onClick={() => setLobbyRoom(room)} className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem', minHeight: 'auto', ...wobblySm }}>
                        Enter lobby
                      </button>
                    ) : (
                      <button
                        onClick={() => handleJoinRoom(room.roomId)}
                        disabled={isFull || room.status !== 'waiting'}
                        className={isFull || room.status !== 'waiting' ? 'btn-secondary' : 'btn-primary'}
                        style={{ padding: '8px 16px', fontSize: '0.85rem', minHeight: 'auto', opacity: isFull || room.status !== 'waiting' ? 0.5 : 1, cursor: isFull || room.status !== 'waiting' ? 'not-allowed' : 'pointer', ...wobblySm }}
                      >
                        {isFull ? 'Full' : <><LogIn className="w-3.5 h-3.5" strokeWidth={2.5} /> Join</>}
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
