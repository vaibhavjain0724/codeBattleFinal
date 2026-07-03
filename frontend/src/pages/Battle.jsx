import { useEffect, useState, useCallback, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Swords, Timer, Trophy, ArrowLeft, CheckCircle, XCircle, CheckCircle2, MessageCircle } from 'lucide-react';
import { Play, Send, TerminalSquare, ChevronDown, Flame, Crown, Shield, FlaskConical, AlertTriangle, Flag } from 'lucide-react';
import Editor from '@monaco-editor/react';
import api from '../api/axios';
import socket from '../socket';
import { radius } from '../design-tokens';

// Lightweight SHA-256 for code hashing (browser-native)
async function hashCode(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode((str || '').trim()));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

const LANGUAGES = [
  { id: 'javascript', name: 'JavaScript', backendId: 'nodejs' },
  { id: 'python', name: 'Python', backendId: 'python' },
  { id: 'cpp', name: 'C++', backendId: 'cpp' },
  { id: 'java', name: 'Java', backendId: 'java' },
];

const DEFAULT_CODE = {
  javascript: "// Write your solution\nconsole.log('Hello World');",
  python: "# Write your solution\nprint('Hello World')",
  cpp: "#include <iostream>\nusing namespace std;\nint main() {\n    cout << \"Hello World\" << endl;\n    return 0;\n}",
  java: "class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello World\");\n    }\n}",
};

export default function Battle() {
  const { roomId } = useParams();
  const [problems, setProblems] = useState([]);
  const [endTime, setEndTime] = useState(null);
  const [timeLeft, setTimeLeft] = useState(null);
  const [activeProblemIdx, setActiveProblemIdx] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState(null);
  const [languageId, setLanguageId] = useState('javascript');
  const [codes, setCodes] = useState({});
  const [inputData, setInputData] = useState('');
  const [output, setOutput] = useState('');
  const [verdict, setVerdict] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [solvedProblems, setSolvedProblems] = useState(new Set());
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [chatOpen, setChatOpen] = useState(true);
  const chatEndRef = useRef(null);
  const [sampleResult, setSampleResult] = useState(null);

  const wobblySm = { borderRadius: radius.wobblySm };
  const wobblyMd = { borderRadius: radius.wobblyMd };

  const diffBadge = (d) => d === 'easy' ? 'badge-easy' : d === 'medium' ? 'badge-medium' : 'badge-hard';

  // ── Anti-cheat state ──────────────────────────────────────────────────────
  const getUserId = () => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const p = JSON.parse(atob(token.split('.')[1]));
        if (p?.userId) return p.userId;
        if (p?.id) return p.id;
      } catch (e) {}
    }
    return localStorage.getItem("userId") || socket?.id || "unknown";
  };
  const userId = getUserId();

  const [antiCheatWarnings, setAntiCheatWarnings] = useState([]);
  const [warningDismissed, setWarningDismissed] = useState(false);
  const tabSwitchCount = useRef(0);
  const pasteCount = useRef(0);
  const keystrokeTimes = useRef([]);
  const editorRef = useRef(null);

  const emitAntiCheat = useCallback((type, label, count = 1) => {
    socket.emit('antiCheatEvent', { roomId, userId, type, count, timestamp: Date.now() });
    setWarningDismissed(false);
    setAntiCheatWarnings(prev => {
      const existing = prev.find(w => w.type === type);
      if (existing) {
        return prev.map(w => w.type === type ? { ...w, count: w.count + count } : w);
      }
      return [...prev, { type, label, count }];
    });
  }, [roomId, userId]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("battleData");
      if (raw) {
        const { problems: p, endTime: et } = JSON.parse(raw);
        setProblems(p || []);
        setEndTime(et);
        const initial = {};
        (p || []).forEach((prob, i) => {
          initial[i] = prob.boilerplate?.javascript || DEFAULT_CODE.javascript;
        });
        setCodes(initial);
      }
    } catch (e) {}
  }, [roomId]);

  useEffect(() => {
    if (!endTime) return;
    const tick = () => {
      const remaining = Math.max(0, endTime - Date.now());
      setTimeLeft(remaining);
      if (remaining === 0 && !submitted) handleFinalSubmit(true);
    };
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [endTime, submitted]);

  useEffect(() => {
    socket.on("battleResult", ({ rankings }) => {
      setResults(rankings);
      localStorage.removeItem("currentRoom");
      localStorage.removeItem("battleData");
    });
    socket.on("battleChatMessage", (msg) => {
      setChatMessages(prev => [...prev, msg]);
      setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
    });
    return () => { socket.off("battleResult"); socket.off("battleChatMessage"); };
  }, []);

  useEffect(() => {
    if (submitted) return;
    const onVisChange = () => {
      if (document.hidden) {
        tabSwitchCount.current += 1;
        emitAntiCheat('tabSwitch', 'Tab switch', tabSwitchCount.current);
      }
    };
    const onBlur = () => {
      tabSwitchCount.current += 1;
      emitAntiCheat('tabSwitch', 'Tab switch', tabSwitchCount.current);
    };
    document.addEventListener('visibilitychange', onVisChange);
    window.addEventListener('blur', onBlur);
    return () => {
      document.removeEventListener('visibilitychange', onVisChange);
      window.removeEventListener('blur', onBlur);
    };
  }, [submitted, emitAntiCheat]);

  const sendChat = () => {
    if (!chatInput.trim()) return;
    const token = localStorage.getItem('token');
    let username = 'You';
    if (token) { try { username = JSON.parse(atob(token.split('.')[1])).username || 'You'; } catch(e){} }
    socket.emit('battleChat', { roomId, userId, username, message: chatInput.trim() });
    setChatInput('');
  };

  const runSampleTest = async () => {
    const prob = problems[activeProblemIdx];
    const sample = prob?.examples?.[0];
    if (!sample) return;
    setIsRunning(true); setVerdict(null); setSampleResult(null); setOutput(`Running sample test...\n`);
    try {
      const backendLang = LANGUAGES.find(l => l.id === languageId)?.backendId || languageId;
      const res = await api.post('/api/submissions/run', { language: backendLang, code: activeCode, input: sample.input });
      const { stdout, stderr, exception } = res.data;
      if (stderr || exception) { setOutput(`[Error]\n${stderr || exception}`); setSampleResult({ passed: false }); return; }
      const actual = (stdout || '').trim();
      const expected = (sample.output || '').trim();
      const passed = actual === expected;
      setSampleResult({ passed, actual, expected });
      setVerdict(passed ? 'Sample Passed' : 'Sample Failed');
      setOutput(passed ? `✅ Sample PASSED\n\nExpected: ${expected}\nGot:      ${actual}` : `❌ Sample FAILED\n\nExpected: ${expected}\nGot:      ${actual}`);
    } catch (err) { setOutput(`[Failed]\n${err.message}`); } finally { setIsRunning(false); }
  };

  const formatTime = (ms) => {
    if (ms === null || ms === undefined) return '--:--';
    const s = Math.floor(ms / 1000);
    return `${Math.floor(s / 60).toString().padStart(2,'0')}:${(s % 60).toString().padStart(2,'0')}`;
  };
  const timerDanger = timeLeft !== null && timeLeft < 60_000;

  const activeCode = codes[activeProblemIdx] ?? DEFAULT_CODE[languageId];

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    setLanguageId(lang);
    const prob = problems[activeProblemIdx];
    setCodes(prev => ({ ...prev, [activeProblemIdx]: prob?.boilerplate?.[lang] || DEFAULT_CODE[lang] || '' }));
    setOutput(''); setVerdict(null);
  };

  const runCode = async () => {
    setIsRunning(true); setVerdict(null); setOutput('Running...\n');
    try {
      const backendLang = LANGUAGES.find(l => l.id === languageId)?.backendId || languageId;
      const res = await api.post('/api/submissions/run', { language: backendLang, code: activeCode, input: inputData });
      const { stdout, stderr, exception, executionTime } = res.data;
      let text = '';
      if (stderr || exception) text += `[Error]\n${stderr || exception}\n`;
      if (stdout) text += `[Output]\n${stdout}\n`;
      if (!text) text = '[Finished] No output.';
      if (executionTime) text += `\nTime: ${executionTime}ms`;
      setOutput(text);
    } catch (err) {
      setOutput(`[Failed]\n${err.response?.data?.error || err.message}`);
    } finally { setIsRunning(false); }
  };

  const submitCurrentProblem = async () => {
    const prob = problems[activeProblemIdx];
    if (!prob?._id) return;
    setIsRunning(true); setVerdict(null); setOutput('Checking test cases...\n');
    try {
      const backendLang = LANGUAGES.find(l => l.id === languageId)?.backendId || languageId;
      const res = await api.post('/api/submissions/submit', { language: backendLang, code: activeCode, problemId: prob._id });
      const { verdict: v } = res.data;
      setVerdict(v);
      setOutput(`Verdict: ${v}`);
      if (v === 'Accepted') setSolvedProblems(prev => new Set([...prev, activeProblemIdx]));
    } catch (err) {
      setOutput(`[Failed]\n${err.response?.data?.error || err.message}`);
    } finally { setIsRunning(false); }
  };

  const handleFinalSubmit = useCallback(async (auto = false) => {
    if (submitted) return;
    setSubmitted(true);
    let codeHash = null;
    try {
      const allCode = Object.values(codes).join('\n---\n');
      codeHash = await hashCode(allCode);
    } catch (_) {}
    socket.emit("submitSolution", { roomId, userId, solvedCount: solvedProblems.size, codeHash });
  }, [submitted, roomId, userId, solvedProblems, codes]);

  const isOutputError = output.includes('[Error]') || output.includes('[Failed]');
  const isAccepted = verdict === 'Accepted';

  // ── Results ──
  if (results) {
    const mine = results.find(r => r.userId === userId);
    const isWinner = mine?.rank === 1;
    const anyFlagged = results.some(r => r.flagged);
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 page-enter">
        <div className="card p-10 max-w-lg w-full text-center" style={{ ...wobblyMd }}>
          <div className="icon-circle w-16 h-16 mx-auto mb-6" style={{ color: isWinner ? 'var(--accent)' : 'var(--text-3)' }}>
            {isWinner ? <Crown className="w-10 h-10" strokeWidth={2.5} /> : <Shield className="w-10 h-10" strokeWidth={2.5} />}
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: 4 }}>
            {isWinner ? '🏆 Victory!' : 'Battle over'}
          </h2>
          <p className="badge" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', marginBottom: 32 }}>Room: {roomId}</p>

          {anyFlagged && (
            <div className="badge badge-hot mb-5" style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: 12, textAlign: 'left' }}>
              <Flag className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={2.5} />
              <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem' }}>Suspicious activity was detected during this battle. Results are marked below.</p>
            </div>
          )}

          <div className="space-y-4 mb-8">
            {results.map(r => {
              const isYou = r.userId === userId;
              const sec = r.timeTaken ? (r.timeTaken / 1000).toFixed(1) : '—';
              const score = r.suspicionScore ?? 0;
              const barColor = score >= 60 ? 'var(--accent)' : score >= 30 ? 'var(--medium)' : 'var(--secondary)';
              const scoreLabelColor = score >= 60 ? 'var(--accent)' : score >= 30 ? 'var(--medium)' : 'var(--secondary)';
              return (
                <div key={r.userId} className="card p-4 text-left"
                  style={{ ...wobblySm, borderColor: isYou ? 'var(--secondary)' : 'var(--border)', background: isYou ? 'rgba(45, 93, 161, 0.05)' : 'var(--bg-raised)' }}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span style={{
                        fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700,
                        color: r.rank === 1 ? 'var(--accent)' : 'var(--text-3)',
                      }}>#{r.rank}</span>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <p style={{ fontFamily: 'var(--font-ui)', fontWeight: 400, color: 'var(--text-1)', fontSize: '0.9rem' }}>{isYou ? 'You' : 'Opponent'}</p>
                          {r.flagged && (
                            <span title={r.flags?.join(' • ')} className="badge badge-hot" style={{ fontSize: '0.65rem', cursor: 'help' }}>
                              <Flag className="w-2.5 h-2.5" strokeWidth={2.5} /> Flagged
                            </span>
                          )}
                        </div>
                        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-4)' }}>{String(r.userId).substring(0, 12)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--text-1)', fontSize: '0.9rem' }}>{r.solvedCount} solved</p>
                      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-4)' }}>{sec}s</p>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div className="flex items-center justify-between mb-1">
                      <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.75rem', color: 'var(--text-3)' }}>Suspicion</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700, color: scoreLabelColor }}>{score}/100</span>
                    </div>
                    <div style={{ height: 6, width: '100%', background: 'var(--bg-inset)', border: '2px solid var(--border)', ...wobblySm, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${score}%`, background: barColor, transition: 'width 0.7s ease' }} />
                    </div>
                    {r.flagged && r.flags?.length > 0 && (
                      <div className="mt-2 space-y-0.5">
                        {r.flags.map((f, i) => (
                          <p key={i} style={{ fontFamily: 'var(--font-ui)', fontSize: '0.7rem', color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: 4 }}>
                            <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0 }} />{f}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <Link to="/battles" className="btn-primary w-full" style={{ padding: '12px 16px', fontSize: '1rem', minHeight: 'auto', ...wobblySm }}>
            Back to battles
          </Link>
        </div>
      </div>
    );
  }

  // ── Loading ──
  if (problems.length === 0) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center">
        <div className="sketch-spinner mb-4" />
        <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-3)', fontSize: '0.9rem' }}>Loading battle arena...</p>
      </div>
    );
  }

  const activeProblem = problems[activeProblemIdx];

  // ── Battle UI ──
  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] overflow-hidden" style={{ background: 'var(--bg)', color: 'var(--text-1)' }}>

      {/* Anti-cheat warning banner */}
      {antiCheatWarnings.length > 0 && !warningDismissed && (
        <div className="shrink-0 flex items-start gap-3 px-4 py-2.5 badge badge-medium"
          style={{ display: 'flex', borderRadius: 0, borderLeft: 'none', borderRight: 'none', borderTop: 'none', background: 'var(--bg-postit)', animation: 'enter-up 0.3s ease' }}>
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--medium)' }} strokeWidth={2.5} />
          <div className="flex-1 min-w-0">
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: 4 }}>Anti-cheat monitor active</p>
            <div className="flex flex-wrap gap-2">
              {antiCheatWarnings.map(w => (
                <span key={w.type} className="badge badge-medium" style={{ fontSize: '0.7rem' }}>
                  {w.type === 'tabSwitch' && `Tab switched ${w.count}x`}
                  {w.type === 'paste' && `Code pasted ${w.count}x`}
                  {w.type === 'fastTyping' && 'Fast typing detected'}
                </span>
              ))}
            </div>
          </div>
          <button onClick={() => setWarningDismissed(true)} style={{ fontFamily: 'var(--font-ui)', fontSize: '0.75rem', color: 'var(--text-4)', background: 'none', border: 'none', cursor: 'pointer' }}>✕</button>
        </div>
      )}

      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2 shrink-0 gap-4"
        style={{ background: 'var(--bg-postit)', borderBottom: '2px dashed var(--border)' }}>
        <div className="flex items-center gap-3">
          <Link to="/battles" className="sketch-link" style={{ display: 'flex' }}><ArrowLeft className="w-4 h-4" strokeWidth={2.5} /></Link>
          <div className="flex items-center gap-2">
            <div className="icon-circle w-7 h-7" style={{ color: 'var(--accent)' }}>
              <Swords className="w-3.5 h-3.5" strokeWidth={2.5} />
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem' }}>Battle</span>
            <span className="badge hidden md:inline-flex" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem' }}>{roomId}</span>
          </div>
        </div>

        {/* Problem tabs */}
        <div className="flex items-center gap-1.5">
          {problems.map((_, i) => (
            <button key={i} onClick={() => { setActiveProblemIdx(i); setOutput(''); setVerdict(null); }}
              className={activeProblemIdx === i ? 'btn-primary' : solvedProblems.has(i) ? 'btn-secondary badge-neon' : 'btn-secondary'}
              style={{ padding: '4px 10px', fontSize: '0.75rem', minHeight: 'auto', ...wobblySm }}>
              {solvedProblems.has(i) && <CheckCircle className="w-3 h-3" strokeWidth={2.5} />} P{i + 1}
            </button>
          ))}
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-4)', marginLeft: 4 }}>{solvedProblems.size}/{problems.length}</span>
        </div>

        {/* Timer */}
        <div className={`badge ${timerDanger ? 'badge-hot' : ''}`}
          style={{
            fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.9rem', padding: '6px 14px',
            display: 'flex', alignItems: 'center', gap: 8, ...wobblySm,
          }}>
          <Timer className="w-3.5 h-3.5" strokeWidth={2.5} />{formatTime(timeLeft)}
        </div>

        {submitted ? (
          <div className="badge badge-neon" style={{ padding: '6px 14px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 6 }}>
            <CheckCircle className="w-4 h-4" strokeWidth={2.5} /> Submitted
          </div>
        ) : (
          <button onClick={() => handleFinalSubmit(false)} className="btn-danger" style={{ padding: '6px 14px', fontSize: '0.85rem', minHeight: 'auto', ...wobblySm }}>
            <Flame className="w-3.5 h-3.5" strokeWidth={2.5} /> End battle
          </button>
        )}
      </div>

      {/* Split layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Problem panel */}
        <div className="w-2/5 flex flex-col shrink-0" style={{ borderRight: '2px dashed var(--border)', background: 'var(--bg-raised)' }}>
          <div className="flex-1 overflow-y-auto p-6">
            <div className="flex items-start justify-between mb-4">
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-1)' }}>{activeProblem.title}</h2>
              <span className={`badge ${diffBadge(activeProblem.difficulty)}`} style={{ fontSize: '0.75rem', textTransform: 'capitalize', flexShrink: 0, marginLeft: 12 }}>
                {activeProblem.difficulty}
              </span>
            </div>
            <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-2)', marginBottom: 24, lineHeight: 1.6, fontSize: '0.9rem' }}>{activeProblem.description}</p>
            {activeProblem.examples?.length > 0 && (
              <div className="space-y-3">
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-3)' }}>Examples</h3>
                {activeProblem.examples.map((ex, i) => (
                  <div key={i} className="card p-4" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', ...wobblySm }}>
                    <div><span style={{ color: 'var(--text-3)' }}>Input: </span><span style={{ color: 'var(--secondary)', whiteSpace: 'pre-wrap' }}>{ex.input}</span></div>
                    <div><span style={{ color: 'var(--text-3)' }}>Output: </span><span style={{ color: 'var(--secondary)' }}>{ex.output}</span></div>
                  </div>
                ))}
                <button onClick={runSampleTest} disabled={isRunning} className="btn-secondary"
                  style={{ padding: '6px 12px', fontSize: '0.8rem', minHeight: 'auto', color: 'var(--secondary)', opacity: isRunning ? 0.5 : 1, display: 'flex', alignItems: 'center', gap: 6, ...wobblySm }}>
                  <FlaskConical className="w-3 h-3" strokeWidth={2.5} /> Run sample test
                </button>
                {sampleResult && (
                  <div className={`badge ${sampleResult.passed ? 'badge-neon' : 'badge-hot'}`} style={{ display: 'block', padding: 10, fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>
                    {sampleResult.passed ? '✅ Sample passed!' : `❌ Expected: ${sampleResult.expected}, Got: ${sampleResult.actual}`}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Chat panel */}
          <div className={`flex flex-col border-t ${chatOpen ? 'h-52' : 'h-9'}`} style={{ borderColor: 'var(--border)', borderStyle: 'dashed', transition: 'height 0.3s' }}>
            <button onClick={() => setChatOpen(!chatOpen)}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 16px', fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-3)', background: 'var(--bg-inset)', border: 'none', cursor: 'pointer', flexShrink: 0 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><MessageCircle className="w-3.5 h-3.5" strokeWidth={2.5} /> Battle chat</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-4)' }}>{chatOpen ? '▾' : '▸'}</span>
            </button>
            {chatOpen && (
              <>
                <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1.5">
                  {chatMessages.length === 0 && <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.75rem', color: 'var(--text-4)', fontStyle: 'italic', textAlign: 'center', marginTop: 16 }}>No messages yet</div>}
                  {chatMessages.map((m, i) => (
                    <div key={i} style={{ fontSize: '0.8rem', textAlign: m.userId === userId ? 'right' : 'left' }}>
                      <span style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-4)', fontSize: '0.7rem' }}>{m.userId === userId ? 'You' : m.username}: </span>
                      <span className={m.userId === userId ? 'badge badge-neon' : 'badge'}
                        style={{ display: 'inline-block', padding: '4px 10px', fontSize: '0.8rem', maxWidth: '80%', wordBreak: 'break-word' }}>
                        {m.message}
                      </span>
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>
                <div className="flex gap-2 px-3 py-2 shrink-0" style={{ borderTop: '1px dashed var(--border)' }}>
                  <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') sendChat(); }}
                    placeholder="Type a message..." className="input-field flex-1"
                    style={{ minHeight: 'auto', padding: '6px 12px', fontSize: '0.8rem', ...wobblySm }} />
                  <button onClick={sendChat} className="btn-primary" style={{ padding: '6px 12px', fontSize: '0.8rem', minHeight: 'auto', ...wobblySm }}>
                    <Send className="w-3 h-3" strokeWidth={2.5} />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Editor panel */}
        <div className="flex-1 flex flex-col overflow-hidden" style={{ background: 'var(--bg-raised)' }}>
          {/* Editor controls */}
          <div className="flex items-center justify-between px-4 py-2 shrink-0"
            style={{ background: 'var(--bg-postit)', borderBottom: '2px dashed var(--border)' }}>
            <div className="relative">
              <select value={languageId} onChange={handleLanguageChange} className="input-field"
                style={{ width: 'auto', minHeight: 'auto', padding: '6px 32px 6px 12px', fontSize: '0.9rem', ...wobblySm }}>
                {LANGUAGES.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none" style={{ color: 'var(--text-3)' }} strokeWidth={2.5} />
            </div>

            {verdict && (
              <div className={`badge ${isAccepted ? 'badge-neon' : 'badge-hot'}`} style={{ fontSize: '0.85rem', padding: '6px 12px' }}>
                {isAccepted ? <CheckCircle2 style={{ width: 14, height: 14 }} strokeWidth={2.5} /> : <XCircle style={{ width: 14, height: 14 }} strokeWidth={2.5} />}{verdict}
              </div>
            )}

            <div className="flex gap-2">
              <button onClick={runCode} disabled={isRunning} className="btn-secondary"
                style={{ padding: '6px 14px', fontSize: '0.85rem', minHeight: 'auto', opacity: isRunning ? 0.5 : 1, ...wobblySm }}>
                <Play className="w-3.5 h-3.5" strokeWidth={2.5} /> Run
              </button>
              <button onClick={submitCurrentProblem} disabled={isRunning || submitted} className="btn-primary"
                style={{ padding: '6px 14px', fontSize: '0.85rem', minHeight: 'auto', opacity: isRunning || submitted ? 0.5 : 1, ...wobblySm }}>
                <Send className="w-3.5 h-3.5" strokeWidth={2.5} /> Submit
              </button>
            </div>
          </div>

          {/* Monaco */}
          <div className="flex-1 min-h-0 relative" style={{ border: '3px solid var(--border)', margin: '0 8px', ...wobblySm }}>
            <Editor height="100%" language={languageId} theme="vs-dark"
              value={activeCode}
              onChange={v => {
                setCodes(prev => ({ ...prev, [activeProblemIdx]: v || '' }));
                const now = Date.now();
                keystrokeTimes.current.push(now);
                if (keystrokeTimes.current.length > 20) keystrokeTimes.current.shift();
                if (keystrokeTimes.current.length >= 15) {
                  const span = now - keystrokeTimes.current[keystrokeTimes.current.length - 15];
                  if (span < 1500) {
                    emitAntiCheat('fastTyping', 'Fast typing', 1);
                    keystrokeTimes.current = [];
                  }
                }
              }}
              onMount={(editor) => {
                editorRef.current = editor;
                editor.onDidPaste(() => {
                  pasteCount.current += 1;
                  emitAntiCheat('paste', 'Paste', pasteCount.current);
                });
              }}
              options={{ minimap: { enabled: false }, fontSize: 14, padding: { top: 12 }, scrollBeyondLastLine: false, smoothScrolling: true, renderLineHighlight: 'gutter' }} />
          </div>

          {/* Terminal */}
          <div className="h-40 shrink-0 flex flex-col m-2 mt-0 card" style={{ padding: 0, overflow: 'hidden', ...wobblySm }}>
            <div className="flex items-center justify-between px-4 py-1.5"
              style={{ borderBottom: '2px dashed var(--border)', background: 'var(--bg-inset)', fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-3)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><TerminalSquare className="w-3.5 h-3.5" strokeWidth={2.5} /> Console</div>
              {isRunning && (
                <span style={{ color: 'var(--secondary)', display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75rem' }}>
                  <span className="sketch-spinner" style={{ width: 12, height: 12, borderWidth: 2 }} />Running...
                </span>
              )}
            </div>
            <div className="flex flex-1 overflow-hidden">
              <div className="w-1/3 flex flex-col" style={{ borderRight: '1px dashed var(--border)' }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.75rem', color: 'var(--text-4)', padding: '4px 12px', borderBottom: '1px dashed var(--border)' }}>Input</div>
                <textarea value={inputData} onChange={e => setInputData(e.target.value)}
                  placeholder="stdin..." className="input-field flex-1"
                  style={{ border: 'none', boxShadow: 'none', borderRadius: 0, minHeight: 'auto', padding: 12, fontFamily: 'var(--font-mono)', fontSize: '0.8rem', resize: 'none', background: 'transparent' }} />
              </div>
              <div className="flex-1 overflow-y-auto p-3">
                {output ? (
                  <pre style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', whiteSpace: 'pre-wrap', color: isOutputError ? 'var(--accent)' : 'var(--text-2)' }}>{output}</pre>
                ) : (
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-4)', fontStyle: 'italic', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    Run or submit to see output.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
