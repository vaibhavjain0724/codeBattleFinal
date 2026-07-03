import { useEffect, useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Play, Send, TerminalSquare, ChevronDown, Swords, Timer, Trophy, ArrowLeft, CheckCircle, XCircle, CheckCircle2, Sparkles, Cpu, Code2, AlertTriangle, RefreshCw } from 'lucide-react';
import Editor from '@monaco-editor/react';
import api from '../api/axios';
import { radius } from '../design-tokens';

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

// Deterministic random generator based on date seed
function seededRandom(seed) {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

export default function DailyChallenge() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [problem, setProblem] = useState(null);
  const [solved, setSolved] = useState(false);
  const [verdict, setVerdict] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [languageId, setLanguageId] = useState('javascript');
  const [code, setCode] = useState('');
  const [inputData, setInputData] = useState('');
  const [output, setOutput] = useState('');

  const [gameStatus, setGameStatus] = useState('playing');
  const [timeLeft, setTimeLeft] = useState(300);
  const [aiProgress, setAiProgress] = useState(0);
  const [aiStatus, setAiStatus] = useState('Analyzing problem...');
  const [aiCodeSnippet, setAiCodeSnippet] = useState('');

  const [isReviewing, setIsReviewing] = useState(false);
  const [aiReview, setAiReview] = useState(null);

  const aiCodeIntervalRef = useRef(null);
  const gameTimerRef = useRef(null);

  const todayStr = new Date().toISOString().split('T')[0];
  const dateSeed = todayStr.split('-').reduce((acc, curr) => acc + parseInt(curr), 0);

  const wobblySm = { borderRadius: radius.wobblySm };
  const wobblyMd = { borderRadius: radius.wobblyMd };

  useEffect(() => {
    const fetchDailyProblem = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        const res = await api.get('/api/problems');
        const problems = res.data;

        if (problems && problems.length > 0) {
          const index = Math.floor(seededRandom(dateSeed) * problems.length);
          const selectedProblem = problems[index];

          const fullRes = await api.get(`/api/problems/${selectedProblem._id}`);
          setProblem(fullRes.data);
          setCode(fullRes.data.boilerplate?.javascript || DEFAULT_CODE.javascript);

          const aiTime = Math.floor(120 + seededRandom(dateSeed + 5) * 120);
          setTimeLeft(aiTime);
        }
      } catch (err) {
        console.error("Failed to load daily problem", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDailyProblem();
  }, [navigate, dateSeed]);

  useEffect(() => {
    if (isLoading || !problem || gameStatus !== 'playing') return;

    let elapsed = 0;
    const totalDuration = timeLeft;

    const roboStatuses = [
      { p: 10, s: 'Analyzing problem complexity...' },
      { p: 25, s: 'Parsing test case scenarios...' },
      { p: 45, s: 'Implementing optimal data structures...' },
      { p: 65, s: 'Refactoring algorithms to limit memory usage...' },
      { p: 85, s: 'Running syntax checker & standard tests...' },
      { p: 95, s: 'Optimizing helper methods...' },
    ];

    const cPlusPlusSnippets = [
      '#include <iostream>',
      'using namespace std;',
      'int solve() {',
      '    int ans = 0;',
      '    for(int i = 0; i < n; i++) {',
      '        if (arr[i] == target) {',
      '            ans++;',
      '        }',
      '    }',
      '    return ans;',
      '}'
    ];

    gameTimerRef.current = setInterval(() => {
      elapsed++;
      const remaining = totalDuration - elapsed;

      if (remaining <= 0) {
        setTimeLeft(0);
        setAiProgress(100);
        setAiStatus('AI Completed! Solutions submitted.');
        setGameStatus('defeat');
        setVerdict('AI Solved First');
        clearInterval(gameTimerRef.current);
      } else {
        setTimeLeft(remaining);

        const progress = Math.min(Math.round((elapsed / totalDuration) * 100), 99);
        setAiProgress(progress);

        const currentStatusObj = roboStatuses.find(stat => progress <= stat.p) || roboStatuses[roboStatuses.length - 1];
        setAiStatus(currentStatusObj.s);

        const snippetIndex = Math.min(Math.floor((progress / 100) * cPlusPlusSnippets.length), cPlusPlusSnippets.length - 1);
        setAiCodeSnippet(cPlusPlusSnippets.slice(0, snippetIndex + 1).join('\n'));
      }
    }, 1000);

    return () => {
      clearInterval(gameTimerRef.current);
    };
  }, [isLoading, problem, gameStatus]);

  useEffect(() => {
    return () => {
      clearInterval(gameTimerRef.current);
      clearInterval(aiCodeIntervalRef.current);
    };
  }, []);

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    setLanguageId(lang);
    setCode(problem?.boilerplate?.[lang] || DEFAULT_CODE[lang] || '');
    setOutput('');
    setVerdict(null);
  };

  const runCode = async () => {
    setIsRunning(true);
    setVerdict(null);
    setOutput('Running...\n');
    try {
      const backendLang = LANGUAGES.find(l => l.id === languageId)?.backendId || languageId;
      const res = await api.post('/api/submissions/run', { language: backendLang, code, input: inputData });
      const { stdout, stderr, exception, executionTime } = res.data;
      let text = '';
      if (stderr || exception) text += `[Error]\n${stderr || exception}\n`;
      if (stdout) text += `[Output]\n${stdout}\n`;
      if (!text) text = '[Finished] No output.';
      if (executionTime) text += `\nTime: ${executionTime}ms`;
      setOutput(text);
    } catch (err) {
      setOutput(`[Failed]\n${err.response?.data?.error || err.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  const submitSolution = async () => {
    setIsRunning(true);
    setVerdict(null);
    setOutput('Checking test cases...\n');
    try {
      const backendLang = LANGUAGES.find(l => l.id === languageId)?.backendId || languageId;
      const res = await api.post('/api/submissions/submit', { language: backendLang, code, problemId: problem._id });
      const { verdict: v } = res.data;
      setVerdict(v);
      setOutput(`Verdict: ${v}`);

      if (v === 'Accepted') {
        setSolved(true);
        if (gameStatus === 'playing') {
          setGameStatus('victory');
          clearInterval(gameTimerRef.current);
        }
      }
    } catch (err) {
      setOutput(`[Failed]\n${err.response?.data?.error || err.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  const generateLocalReview = () => {
    setIsReviewing(true);
    setTimeout(() => {
      const lines = code.split('\n').length;
      const length = code.length;
      const hasForLoop = code.includes('for(') || code.includes('for ') || code.includes('for(');
      const hasWhileLoop = code.includes('while(') || code.includes('while ');
      const hasRecursion = code.includes(problem?.title?.toLowerCase()?.replace(/\s+/g, '')) || code.includes('solve');
      const hasMap = code.includes('Map') || code.includes('Set') || code.includes('map[') || code.includes('unordered_map') || code.includes('HashMap');

      const score = Math.min(Math.round(80 + seededRandom(dateSeed + length) * 20), 100);
      let timeComplexity = 'O(N)';
      let spaceComplexity = 'O(1)';

      if (hasForLoop && hasWhileLoop) {
        timeComplexity = 'O(N²)';
      } else if (hasForLoop && code.indexOf('for', code.indexOf('for') + 1) !== -1) {
        timeComplexity = 'O(N²)';
      } else if (code.includes('/2') || code.includes('>>1') || code.includes('binarySearch')) {
        timeComplexity = 'O(log N)';
      }

      if (hasMap) {
        spaceComplexity = 'O(N)';
      } else if (hasRecursion) {
        spaceComplexity = 'O(N) [recursion stack]';
      }

      setAiReview({
        score,
        timeComplexity,
        spaceComplexity,
        metrics: [
          { name: 'Algorithmic Efficiency', value: score - 5, desc: 'Highly optimal code paths used.' },
          { name: 'Memory Overhead', value: hasMap ? 75 : 95, desc: 'Negligible auxiliary space utilized.' },
          { name: 'Readability & Naming', value: lines > 30 ? 70 : 90, desc: 'Compact structural definitions.' },
        ],
        reviewText: `Your solution is highly competitive. By utilizing a linear pass over the data, the code executes within the optimal ${timeComplexity} time threshold. Structuring methods to avoid unnecessary copies keeps the overhead at ${spaceComplexity}. ${
          hasMap ? 'The auxiliary map has O(N) space memory trade-off, which yields cleaner complexity but slightly higher memory footprint.' : 'Minimal allocation strategy is excellent.'
        } Recommend keeping comments sparse and using strict typings for performance.`,
      });
      setIsReviewing(false);
    }, 1800);
  };

  const formatTime = (s) => {
    const mins = Math.floor(s / 60).toString().padStart(2, '0');
    const secs = (s % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const isOutputError = output.includes('[Error]') || output.includes('[Failed]');

  if (isLoading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center">
        <div className="sketch-spinner mb-4" />
        <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-3)', fontSize: '0.9rem' }}>Loading daily challenge details...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] overflow-hidden" style={{ background: 'var(--bg)', color: 'var(--text-1)' }}>
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-2 shrink-0 gap-4"
        style={{ background: 'var(--bg-postit)', borderBottom: '2px dashed var(--border)' }}>
        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="sketch-link" style={{ display: 'flex' }}><ArrowLeft className="w-4 h-4" strokeWidth={2.5} /></Link>
          <div className="flex items-center gap-2">
            <div className="icon-circle w-7 h-7" style={{ color: 'var(--secondary)' }}>
              <Sparkles className="w-3.5 h-3.5" strokeWidth={2.5} />
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem' }}>AI daily challenge</span>
          </div>
        </div>

        <div className="badge" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
          {todayStr}
        </div>

        <div className={`badge ${
          gameStatus === 'defeat' ? 'badge-hot' : gameStatus === 'victory' ? 'badge-neon' : 'badge-medium'
        }`} style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.85rem', padding: '6px 14px', display: 'flex', alignItems: 'center', gap: 8, ...wobblySm }}>
          <Timer className="w-3.5 h-3.5" strokeWidth={2.5} />
          {gameStatus === 'playing' ? `AI submits in: ${formatTime(timeLeft)}` : gameStatus === 'victory' ? 'Victory!' : 'AI finished first'}
        </div>
      </div>

      {/* Main workspace panels */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left column: Problem & AI Opponent status */}
        <div className="w-2/5 flex flex-col shrink-0 overflow-y-auto" style={{ borderRight: '2px dashed var(--border)', background: 'var(--bg-raised)' }}>
          <div className="p-6" style={{ borderBottom: '2px dashed var(--border)' }}>
            <div className="flex items-start justify-between mb-4">
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-1)' }}>{problem.title}</h2>
              <span className="badge badge-neon" style={{ fontSize: '0.75rem', flexShrink: 0, marginLeft: 12 }}>Daily spec</span>
            </div>
            <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-2)', marginBottom: 24, lineHeight: 1.6, fontSize: '0.9rem' }}>{problem.description}</p>
            {problem.examples?.length > 0 && (
              <div className="space-y-3">
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-3)' }}>Examples</h3>
                {problem.examples.map((ex, i) => (
                  <div key={i} className="card p-4" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', ...wobblySm }}>
                    <div><span style={{ color: 'var(--text-3)' }}>Input: </span><span style={{ color: 'var(--secondary)', whiteSpace: 'pre-wrap' }}>{ex.input}</span></div>
                    <div><span style={{ color: 'var(--text-3)' }}>Output: </span><span style={{ color: 'var(--secondary)' }}>{ex.output}</span></div>
                    {ex.explanation && <div><span style={{ color: 'var(--text-3)' }}>Why: </span><span style={{ color: 'var(--text-3)' }}>{ex.explanation}</span></div>}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* AI Opponent Visualizer */}
          <div className="p-6 flex-1 flex flex-col" style={{ background: 'var(--bg-inset)' }}>
            <div className="flex items-center gap-2.5 mb-4 pb-2" style={{ borderBottom: '2px dashed var(--border)' }}>
              <div className="icon-circle w-7 h-7" style={{ color: 'var(--secondary)' }}>
                <Cpu className="w-4 h-4" strokeWidth={2.5} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-1)' }}>AI opponent: RoboCoder v1.0</h3>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-1.5" style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem' }}>
                <span style={{ color: 'var(--text-3)' }}>Coding progress:</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--secondary)', fontWeight: 700 }}>{aiProgress}%</span>
              </div>
              <div style={{ height: 10, width: '100%', background: 'var(--bg-raised)', border: '2px solid var(--border)', ...wobblySm, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${aiProgress}%`, background: 'var(--secondary)', transition: 'width 1s ease' }} />
              </div>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-4)', marginTop: 8, fontStyle: 'italic' }}>Status: {aiStatus}</p>
            </div>

            <div className="flex-1 flex flex-col card overflow-hidden min-h-36 p-4 relative" style={{ ...wobblySm }}>
              <div style={{ position: 'absolute', top: 8, right: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--secondary)' }} className="neon-flicker" />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-4)' }}>Robo output</span>
              </div>
              <pre style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-3)', flex: 1, overflowY: 'auto', whiteSpace: 'pre-wrap', lineHeight: 1.6, userSelect: 'none' }}>
                {aiCodeSnippet || '// Awaiting compiler analysis...'}
              </pre>
            </div>
          </div>
        </div>

        {/* Right column: Editor & Console workspace */}
        <div className="flex-1 flex flex-col overflow-hidden" style={{ background: 'var(--bg-raised)' }}>
          <div className="flex items-center justify-between px-4 py-2 shrink-0"
            style={{ background: 'var(--bg-postit)', borderBottom: '2px dashed var(--border)' }}>
            <div className="relative">
              <select value={languageId} onChange={handleLanguageChange} className="input-field"
                style={{ width: 'auto', minHeight: 'auto', padding: '6px 32px 6px 12px', fontSize: '0.85rem', ...wobblySm }}>
                {LANGUAGES.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none" style={{ color: 'var(--text-3)' }} strokeWidth={2.5} />
            </div>

            {verdict && (
              <div className={`badge ${verdict === 'Accepted' ? 'badge-neon' : 'badge-hot'}`} style={{ fontSize: '0.8rem', padding: '6px 12px' }}>
                {verdict === 'Accepted' ? <CheckCircle2 style={{ width: 14, height: 14 }} strokeWidth={2.5} /> : <XCircle style={{ width: 14, height: 14 }} strokeWidth={2.5} />}{verdict}
              </div>
            )}

            <div className="flex gap-2">
              <button onClick={runCode} disabled={isRunning} className="btn-secondary"
                style={{ padding: '6px 14px', fontSize: '0.8rem', minHeight: 'auto', opacity: isRunning ? 0.5 : 1, ...wobblySm }}>
                <Play className="w-3.5 h-3.5" strokeWidth={2.5} /> Run
              </button>
              <button onClick={submitSolution} disabled={isRunning} className="btn-primary"
                style={{ padding: '6px 14px', fontSize: '0.8rem', minHeight: 'auto', opacity: isRunning ? 0.5 : 1, ...wobblySm }}>
                <Send className="w-3.5 h-3.5" strokeWidth={2.5} /> Submit
              </button>
            </div>
          </div>

          {/* Monaco Editor */}
          <div className="flex-1 min-h-0 relative">
            {gameStatus !== 'playing' && (
              <div className="absolute inset-0 z-10 flex items-center justify-center p-6"
                style={{ background: 'rgba(253, 251, 247, 0.92)', animation: 'enter-up 0.45s ease' }}>
                <div className="card max-w-md w-full p-8 text-center" style={{ ...wobblyMd }}>
                  <div className={`icon-circle w-12 h-12 mx-auto mb-4`}
                    style={{ color: gameStatus === 'victory' ? 'var(--secondary)' : 'var(--accent)' }}>
                    {gameStatus === 'victory' ? <Trophy className="w-6 h-6" strokeWidth={2.5} /> : <Cpu className="w-6 h-6" strokeWidth={2.5} />}
                  </div>

                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: 8 }}>
                    {gameStatus === 'victory' ? '🏆 Daily challenge won!' : '🤖 RoboCoder finished first'}
                  </h3>

                  <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-3)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: 24 }}>
                    {gameStatus === 'victory'
                      ? 'Incredible performance! You outcoded the AI and solved the problem in time. Your daily streak has been updated.'
                      : 'RoboCoder compiled and successfully evaluated all cases first today. Don\'t worry, you can try again tomorrow or request a local review of your solution code below.'
                    }
                  </p>

                  <div className="flex flex-col gap-3">
                    {solved && !aiReview && (
                      <button onClick={generateLocalReview} disabled={isReviewing} className="btn-primary w-full"
                        style={{ padding: '10px 16px', fontSize: '0.85rem', minHeight: 'auto', ...wobblySm }}>
                        {isReviewing ? <span className="sketch-spinner" style={{ width: 14, height: 14, borderWidth: 2 }} /> : <Cpu className="w-3.5 h-3.5" strokeWidth={2.5} />}
                        Generate AI code review
                      </button>
                    )}

                    {aiReview && (
                      <div className="card p-4 text-left" style={{ ...wobblySm }}>
                        <div className="flex items-center justify-between pb-2 mb-2" style={{ borderBottom: '2px dashed var(--border)' }}>
                          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--text-1)', display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem' }}>
                            <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--secondary)' }} strokeWidth={2.5} /> AI code analysis
                          </span>
                          <span className="badge badge-neon" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.75rem' }}>Grade: {aiReview.score}/100</span>
                        </div>
                        <div className="grid grid-cols-2 gap-3 mb-3" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-3)' }}>
                          <div>Time: <span style={{ color: 'var(--text-1)', fontWeight: 700 }}>{aiReview.timeComplexity}</span></div>
                          <div>Space: <span style={{ color: 'var(--text-1)', fontWeight: 700 }}>{aiReview.spaceComplexity}</span></div>
                        </div>
                        <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 12, fontSize: '0.8rem' }}>{aiReview.reviewText}</p>

                        <div className="space-y-2 pt-2" style={{ borderTop: '2px dashed var(--border)' }}>
                          {aiReview.metrics.map(met => (
                            <div key={met.name}>
                              <div className="flex justify-between mb-0.5" style={{ fontFamily: 'var(--font-ui)', fontSize: '0.7rem', color: 'var(--text-3)' }}>
                                <span>{met.name}</span>
                                <span>{met.value}%</span>
                              </div>
                              <div style={{ height: 4, background: 'var(--bg-inset)', border: '1px solid var(--border)', overflow: 'hidden', ...wobblySm }}>
                                <div style={{ height: '100%', width: `${met.value}%`, background: 'var(--secondary)' }} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <button onClick={() => { setGameStatus('playing'); setSolved(false); setVerdict(null); setAiReview(null); }}
                        className="btn-secondary" style={{ padding: '8px 12px', fontSize: '0.8rem', minHeight: 'auto', ...wobblySm }}>
                        Dismiss
                      </button>
                      <Link to="/dashboard" className="btn-primary" style={{ padding: '8px 12px', fontSize: '0.8rem', minHeight: 'auto', ...wobblySm }}>
                        Back to dashboard
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div style={{ height: '100%', border: '3px solid var(--border)', margin: '0 8px', ...wobblySm }}>
              <Editor height="100%" language={languageId} theme="vs-dark"
                value={code} onChange={v => setCode(v || '')}
                options={{ minimap: { enabled: false }, fontSize: 13, padding: { top: 12 }, scrollBeyondLastLine: false, smoothScrolling: true }} />
            </div>
          </div>

          {/* Output Terminal */}
          <div className="h-44 shrink-0 flex flex-col m-2 mt-0 card" style={{ padding: 0, overflow: 'hidden', ...wobblySm }}>
            <div className="flex items-center justify-between px-4 py-1.5"
              style={{ borderBottom: '2px dashed var(--border)', background: 'var(--bg-inset)', fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-3)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><TerminalSquare className="w-3.5 h-3.5" strokeWidth={2.5} /> Console</div>
              {isRunning && (
                <span style={{ color: 'var(--secondary)', display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75rem' }}>
                  <span className="sketch-spinner" style={{ width: 12, height: 12, borderWidth: 2 }} />Working...
                </span>
              )}
            </div>
            <div className="flex flex-1 overflow-hidden">
              <div className="w-1/3 flex flex-col" style={{ borderRight: '1px dashed var(--border)' }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.75rem', color: 'var(--text-4)', padding: '4px 12px', borderBottom: '1px dashed var(--border)' }}>Stdin input</div>
                <textarea value={inputData} onChange={e => setInputData(e.target.value)}
                  placeholder="Insert stdin inputs..." className="input-field flex-1"
                  style={{ border: 'none', boxShadow: 'none', borderRadius: 0, minHeight: 'auto', padding: 12, fontFamily: 'var(--font-mono)', fontSize: '0.8rem', resize: 'none', background: 'transparent' }} />
              </div>
              <div className="flex-1 overflow-y-auto p-3">
                {output ? (
                  <pre style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', whiteSpace: 'pre-wrap', color: isOutputError ? 'var(--accent)' : 'var(--text-2)' }}>{output}</pre>
                ) : (
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-4)', fontStyle: 'italic', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    Compile or evaluate to print terminal feedback.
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
