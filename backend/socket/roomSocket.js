const Problem = require("../models/Problems")
const User = require("../models/User")
const crypto = require("crypto")

// ─── Anti-Cheat Thresholds ───────────────────────────────────────────────────
// Minimum solve times (ms) per difficulty — anything faster is suspicious
const MIN_SOLVE_MS = {
  easy:   30_000,   // 30 seconds
  medium: 60_000,   // 1 minute
  hard:  120_000,   // 2 minutes
}

// Suspicion score weights
const SCORE_WEIGHTS = {
  tabSwitch:       10,   // per event (capped at 30)
  paste:           25,   // per event (capped at 50)
  fastTyping:      15,   // per event (capped at 15)
  shortSolveTime:  40,   // flat if solved unrealistically fast
  identicalCode:   60,   // flat if code matches opponent exactly
}

function hashCode(code) {
  return crypto.createHash('sha256').update((code || '').trim()).digest('hex')
}

// In-memory room store and matchmaking pool
const rooms = {}
let matchmakingPool = [] // [{ socketId, userId, difficulty, joinedAt }]

// Timer durations per difficulty (ms)
const DURATIONS = {
  easy: 5 * 60 * 1000,
  medium: 10 * 60 * 1000,
  hard: 15 * 60 * 1000,
}

// ─── End Battle ─────────────────────────────────────────────────────────────
async function endBattle(io, roomId) {
  const room = rooms[roomId]
  if (!room || room.status === "finished") return

  room.status = "finished"

  const sorted = [...room.submissions].sort((a, b) => {
    if (b.solvedCount !== a.solvedCount) return b.solvedCount - a.solvedCount
    return a.timeTaken - b.timeTaken
  })

  room.players.forEach((pid) => {
    if (!sorted.find((s) => s.userId === pid)) {
      sorted.push({ userId: pid, solvedCount: 0, timeTaken: Infinity })
    }
  })

  // ── Detect identical code between opponents ──────────────────────────────
  const hashes = Object.values(room.codeHashes)
  const identicalCode =
    hashes.length === 2 &&
    hashes[0] === hashes[1] &&
    hashes[0] !== hashCode('') // ignore empty submissions

  // ── Compute suspicion scores per player ──────────────────────────────────
  function computeSuspicion(userId, timeTaken) {
    let score = 0
    const flags = []
    const log = room.antiCheatLog[userId] || []

    // Count behavioral events
    const tabSwitches = log.filter(e => e.type === 'tabSwitch').reduce((sum, e) => sum + (e.count || 1), 0)
    const pastes      = log.filter(e => e.type === 'paste').reduce((sum, e) => sum + (e.count || 1), 0)
    const fastTyping  = log.filter(e => e.type === 'fastTyping').length

    if (tabSwitches > 0) {
      const pts = Math.min(tabSwitches * SCORE_WEIGHTS.tabSwitch, 30)
      score += pts
      flags.push(`Tab switched ${tabSwitches}x`)
    }
    if (pastes > 0) {
      const pts = Math.min(pastes * SCORE_WEIGHTS.paste, 50)
      score += pts
      flags.push(`Pasted code ${pastes}x`)
    }
    if (fastTyping > 0) {
      score += Math.min(fastTyping * SCORE_WEIGHTS.fastTyping, 15)
      flags.push('Unusually fast typing detected')
    }

    // Solve-time check (only if they actually solved something)
    const sub = room.submissions.find(s => s.userId === userId)
    if (sub && sub.solvedCount > 0) {
      const minMs = MIN_SOLVE_MS[room.difficulty] || 30_000
      if (timeTaken < minMs) {
        score += SCORE_WEIGHTS.shortSolveTime
        flags.push(`Solved in ${(timeTaken / 1000).toFixed(1)}s (too fast for ${room.difficulty})`)
      }
    }

    // Identical code check
    if (identicalCode) {
      score += SCORE_WEIGHTS.identicalCode
      flags.push('Submitted identical code as opponent')
    }

    return { suspicionScore: Math.min(score, 100), flagged: score >= 40, flags }
  }

  const rankings = sorted.map((s, i) => {
    const { suspicionScore, flagged, flags } = computeSuspicion(s.userId, s.timeTaken)
    return {
      rank: i + 1,
      userId: s.userId,
      solvedCount: s.solvedCount,
      timeTaken: s.timeTaken === Infinity ? null : s.timeTaken,
      suspicionScore,
      flagged,
      flags,
    }
  })

  // Helper to update user database records and calculate career suspicion
  async function updateUserStats(userId, result, opponentId, stats) {
    try {
      const user = await User.findById(userId)
      if (!user) return

      if (result === "win") {
        user.wins = (user.wins || 0) + 1
        user.rating = (user.rating || 1200) + 25
      } else {
        user.losses = (user.losses || 0) + 1
        user.rating = Math.max(0, (user.rating || 1200) - 10)
      }

      if (!user.battleHistory) user.battleHistory = []
      user.battleHistory.push({
        opponentId,
        result,
        solvedCount: stats.solvedCount || 0,
        timeTaken: stats.timeTaken === Infinity ? null : stats.timeTaken,
        suspicionScore: stats.suspicionScore || 0,
        flagged: stats.flagged || false,
        flags: stats.flags || [],
        date: new Date(),
      })

      // Keep only last 20 battles
      if (user.battleHistory.length > 20) {
        user.battleHistory = user.battleHistory.slice(-20)
      }

      // Calculate career suspicion as average of all battles in history
      const totalSuspicion = user.battleHistory.reduce((sum, b) => sum + (b.suspicionScore || 0), 0)
      user.careerSuspicion = user.battleHistory.length > 0
        ? Math.round(totalSuspicion / user.battleHistory.length)
        : 0

      // ── Auto-ban if career suspicion exceeds 60 ───────────────────────────
      if (user.careerSuspicion > 60 && !user.battleBanned) {
        user.battleBanned = true
        user.bannedAt = new Date()
        user.banReason = `Career suspicion score reached ${user.careerSuspicion}% (auto-ban threshold: 60%)`
        console.log(`[AntiCheat] AUTO-BAN: User ${userId} banned. Career suspicion: ${user.careerSuspicion}%`)
      }

      await user.save()
    } catch (err) {
      console.error(`Failed to update user stats for ${userId}:`, err.message)
    }
  }

  // ── Update DB: wins / losses / rating / battleHistory ──────────────────
  try {
    const winner = rankings[0]
    const loser = rankings[1]

    if (winner) {
      const opponentId = loser?.userId || null
      await updateUserStats(winner.userId, "win", opponentId, winner)
    }

    if (loser) {
      const opponentId = winner?.userId || null
      await updateUserStats(loser.userId, "loss", opponentId, loser)
    }
  } catch (err) {
    console.error("Failed to update user stats:", err.message)
  }

  io.to(roomId).emit("battleResult", { rankings })

  setTimeout(() => {
    delete rooms[roomId]
    io.emit("roomsUpdated", getPublicRooms())
  }, 5000)
}

function sanitizeRoom(room) {
  if (!room) return null
  const { timer, chatMessages, ...safe } = room
  return safe
}

function getPublicRooms() {
  return Object.values(rooms)
    .filter(r => r.status === "waiting")
    .map(sanitizeRoom)
}

// ─── Main Socket Handler ─────────────────────────────────────────────────────
const handleSockets = (io) => {
  // Map socket.id -> { userId, roomId } for disconnect cleanup
  const socketUserMap = {}

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id)

    socket.emit("roomsUpdated", getPublicRooms())

    // ── findMatch (Ranked / Random Matchmaking) ──────────────────────────────
    socket.on("findMatch", async ({ userId, difficulty = "any" }) => {
      // Check if user is banned
      try {
        const user = await User.findById(userId).select("battleBanned banReason")
        if (user?.battleBanned) {
          return socket.emit("error", `You are banned from battles. Reason: ${user.banReason || 'High suspicion score'}. Contact an admin.`)
        }
      } catch (_) {}

      // Clean up user from any existing matchmaking pool entries
      matchmakingPool = matchmakingPool.filter(p => p.userId !== userId && p.socketId !== socket.id)

      // Find compatible opponent in pool
      const opponentIndex = matchmakingPool.findIndex(p => {
        if (p.userId === userId) return false
        if (difficulty === "any" || p.difficulty === "any") return true
        return p.difficulty === difficulty
      })

      if (opponentIndex !== -1) {
        const opponent = matchmakingPool.splice(opponentIndex, 1)[0]
        const matchDifficulty = (difficulty !== "any" ? difficulty : opponent.difficulty !== "any" ? opponent.difficulty : "medium")
        const roomId = "match_" + Math.random().toString(36).substring(2, 8)

        try {
          let problems = await Problem.aggregate([
            { $match: { difficulty: matchDifficulty } },
            { $sample: { size: 1 } },
          ])

          if (problems.length === 0) {
            problems = await Problem.aggregate([{ $sample: { size: 1 } }])
          }

          if (problems.length === 0) {
            matchmakingPool.push(opponent)
            return socket.emit("error", "No problems available for matchmaking right now.")
          }

          const opponentSocket = io.sockets.sockets.get(opponent.socketId)

          rooms[roomId] = {
            roomId,
            host: opponent.userId,
            players: [opponent.userId, userId],
            status: "started",
            difficulty: matchDifficulty,
            questionCount: 1,
            readyPlayers: [opponent.userId, userId],
            problems,
            startTime: Date.now(),
            endTime: Date.now() + (DURATIONS[matchDifficulty] || DURATIONS.medium),
            submissions: [],
            timer: setTimeout(() => {
              endBattle(io, roomId)
            }, (DURATIONS[matchDifficulty] || DURATIONS.medium)),
            chatMessages: [],
            antiCheatLog: {},
            codeHashes: {},
          }

          socketUserMap[socket.id] = { userId, roomId }
          socket.join(roomId)

          if (opponentSocket) {
            socketUserMap[opponent.socketId] = { userId: opponent.userId, roomId }
            opponentSocket.join(roomId)
          }

          io.to(roomId).emit("battleStarted", {
            problems,
            startTime: rooms[roomId].startTime,
            endTime: rooms[roomId].endTime,
            difficulty: matchDifficulty,
            roomId,
          })

          io.emit("roomsUpdated", getPublicRooms())
          console.log(`[Matchmaking] Match created between ${opponent.userId} and ${userId} in room ${roomId}`)

        } catch (err) {
          console.error("Matchmaking error:", err.message)
          matchmakingPool.push(opponent)
          socket.emit("error", "Failed to start matchmaking battle.")
        }
      } else {
        // No opponent yet -> add to pool
        matchmakingPool.push({
          socketId: socket.id,
          userId,
          difficulty,
          joinedAt: Date.now(),
        })
        socket.emit("matchSearching", { inQueue: true, poolSize: matchmakingPool.length })
        console.log(`[Matchmaking] User ${userId} joined pool. Total waiting: ${matchmakingPool.length}`)
      }
    })

    // ── cancelMatchmaking ───────────────────────────────────────────────────
    socket.on("cancelMatchmaking", ({ userId }) => {
      matchmakingPool = matchmakingPool.filter(p => p.userId !== userId && p.socketId !== socket.id)
      socket.emit("matchCancelled")
      console.log(`[Matchmaking] User ${userId} cancelled. Total waiting: ${matchmakingPool.length}`)
    })

    // ── createRoom ───────────────────────────────────────────────────────────
    socket.on("createRoom", async ({ userId, difficulty = "medium", questionCount = 1 }) => {
      // Check if user is banned
      try {
        const user = await User.findById(userId).select("battleBanned banReason")
        if (user?.battleBanned) {
          return socket.emit("error", `You are banned from battles. Reason: ${user.banReason || 'High suspicion score'}. Contact an admin.`)
        }
      } catch (_) {}

      const roomId = Math.random().toString(36).substring(2, 8)
      socketUserMap[socket.id] = { userId, roomId }
      rooms[roomId] = {
        roomId,
        host: userId,
        players: [userId],
        status: "waiting",
        difficulty,
        questionCount,
        readyPlayers: [],
        problems: [],
        startTime: null,
        endTime: null,
        submissions: [],
        timer: null,
        chatMessages: [],
        antiCheatLog: {},   // { [userId]: [{ type, timestamp, count }] }
        codeHashes: {},     // { [userId]: sha256 of submitted code }
      }

      socket.join(roomId)
      socket.emit("roomCreated", sanitizeRoom(rooms[roomId]))
      io.emit("roomsUpdated", getPublicRooms())
    })

    // ── joinRoom ─────────────────────────────────────────────────────────────
    socket.on("joinRoom", async ({ roomId, userId }) => {
      const room = rooms[roomId]
      if (!room) return socket.emit("error", "Room not found. Check the room ID and try again.")
      if (room.status !== "waiting") return socket.emit("error", "This room's battle has already started.")
      if (room.players.length >= 2) return socket.emit("error", "Room is full.")
      if (room.players.includes(userId)) return socket.emit("error", "You are already in this room.")

      // Check if user is banned
      try {
        const user = await User.findById(userId).select("battleBanned banReason")
        if (user?.battleBanned) {
          return socket.emit("error", `You are banned from battles. Reason: ${user.banReason || 'High suspicion score'}. Contact an admin.`)
        }
      } catch (_) {}

      socketUserMap[socket.id] = { userId, roomId }
      room.players.push(userId)
      socket.join(roomId)

      io.to(roomId).emit("roomJoined", sanitizeRoom(room))
      io.emit("roomsUpdated", getPublicRooms())
    })

    // ── playerReady ──────────────────────────────────────────────────────────
    socket.on("playerReady", async ({ roomId, userId }) => {
      const room = rooms[roomId]
      if (!room) return socket.emit("error", "Room not found")
      if (room.status !== "waiting") return

      if (!room.readyPlayers.includes(userId)) {
        room.readyPlayers.push(userId)
      }

      io.to(roomId).emit("playerReadyUpdate", {
        readyPlayers: room.readyPlayers,
        totalPlayers: room.players.length,
      })

      if (room.readyPlayers.length === 2) {
        try {
          const problems = await Problem.aggregate([
            { $match: { difficulty: room.difficulty } },
            { $sample: { size: room.questionCount } },
          ])

          if (problems.length === 0) {
            return io.to(roomId).emit("error", "No problems found for this difficulty.")
          }

          room.problems = problems
          room.status = "started"
          room.startTime = Date.now()
          room.endTime = room.startTime + DURATIONS[room.difficulty]

          io.to(roomId).emit("battleStarted", {
            problems,
            startTime: room.startTime,
            endTime: room.endTime,
            difficulty: room.difficulty,
            roomId,
          })

          room.timer = setTimeout(() => {
            endBattle(io, roomId)
          }, DURATIONS[room.difficulty])

          io.emit("roomsUpdated", getPublicRooms())
        } catch (err) {
          console.error("Error starting battle:", err.message)
          socket.emit("error", "Failed to start battle")
        }
      }
    })

    // ── antiCheatEvent — receive behavioral signals from frontend ────────────
    socket.on("antiCheatEvent", ({ roomId, userId, type, count, timestamp }) => {
      const room = rooms[roomId]
      if (!room || room.status !== "started") return

      if (!room.antiCheatLog[userId]) room.antiCheatLog[userId] = []
      room.antiCheatLog[userId].push({ type, count: count || 1, timestamp: timestamp || Date.now() })

      console.log(`[AntiCheat] Room ${roomId} | User ${userId} | ${type} | count=${count}`)
    })

    // ── submitSolution ───────────────────────────────────────────────────────
    socket.on("submitSolution", ({ roomId, userId, solvedCount, codeHash }) => {
      const room = rooms[roomId]
      if (!room || room.status !== "started") return

      const timeTaken = Date.now() - room.startTime

      if (room.submissions.find((s) => s.userId === userId)) return

      // Store the code hash for cross-player comparison
      if (codeHash) {
        room.codeHashes[userId] = codeHash
      }

      room.submissions.push({ userId, timeTaken, solvedCount })

      if (room.submissions.length === room.players.length) {
        clearTimeout(room.timer)
        endBattle(io, roomId)
      }
    })

    // ── battleChat — real-time chat inside battle rooms ──────────────────────
    socket.on("battleChat", ({ roomId, userId, username, message }) => {
      const room = rooms[roomId]
      if (!room) return

      const chatMsg = {
        userId,
        username: username || "Anon",
        message: message.substring(0, 500), // limit message length
        timestamp: Date.now(),
      }

      // Store in memory (last 100 messages per room)
      if (!room.chatMessages) room.chatMessages = []
      room.chatMessages.push(chatMsg)
      if (room.chatMessages.length > 100) {
        room.chatMessages = room.chatMessages.slice(-100)
      }

      // Broadcast to everyone in the room
      io.to(roomId).emit("battleChatMessage", chatMsg)
    })

    // ── requestRooms ────────────────────────────────────────────────────────
    socket.on("requestRooms", () => {
      socket.emit("roomsUpdated", getPublicRooms())
    })

    // ── disconnect ───────────────────────────────────────────────────────────
    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id)
      matchmakingPool = matchmakingPool.filter(p => p.socketId !== socket.id)
      const info = socketUserMap[socket.id]
      if (info) {
        const { userId, roomId } = info
        delete socketUserMap[socket.id]
        const room = rooms[roomId]
        if (room) {
          if (room.status === "waiting") {
            // Remove from waiting room — lobby cleanup
            room.players = room.players.filter(p => p !== userId)
            room.readyPlayers = room.readyPlayers.filter(p => p !== userId)
            if (room.players.length === 0) {
              clearTimeout(room.timer)
              delete rooms[roomId]
            }
            io.emit("roomsUpdated", getPublicRooms())
          } else if (room.status === "started") {
            // Auto-submit for disconnected player so room can end cleanly
            if (!room.submissions.find(s => s.userId === userId)) {
              const timeTaken = Date.now() - room.startTime
              room.submissions.push({ userId, timeTaken, solvedCount: 0 })
              if (room.submissions.length === room.players.length) {
                clearTimeout(room.timer)
                endBattle(io, roomId)
              }
            }
          }
        }
      }
      // Tell the disconnected user's tab to clear the stale room from localStorage
      socket.emit("forceClearRoom")
    })
  })
}

module.exports = handleSockets