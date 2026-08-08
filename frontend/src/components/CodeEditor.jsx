import { useState, useRef, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { Play, Send, TerminalSquare, CheckCircle2, XCircle, ChevronDown, Beaker, FlaskConical } from 'lucide-react';
import { radius } from '../design-tokens';
import api from '../api/axios';

const LANGUAGES = [
  { id: 'javascript', name: 'JavaScript', backendId: 'nodejs' },
  { id: 'python', name: 'Python', backendId: 'python' },
  { id: 'cpp', name: 'C++', backendId: 'cpp' },
  { id: 'java', name: 'Java', backendId: 'java' },
];

const DEFAULT_CODE = {
  javascript: "// Write your JavaScript solution here\nconsole.log('Hello World');",
  python: "# Write your Python solution here\nprint('Hello World')",
  cpp: "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write your C++ solution here\n    cout << \"Hello World\" << endl;\n    return 0;\n}",
  java: "class Main {\n    public static void main(String[] args) {\n        // Write your Java solution here\n        System.out.println(\"Hello World\");\n    }\n}"
};

export default function CodeEditor({ boilerplate, problemId, examples = [] }) {
  const [languageId, setLanguageId] = useState('javascript');
  const [code, setCode] = useState('');
  const [inputData, setInputData] = useState('');
  const [output, setOutput] = useState('');
  const [verdict, setVerdict] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [activeTestTab, setActiveTestTab] = useState(0);
  const [terminalTab, setTerminalTab] = useState('testcases');
  const [sampleResult, setSampleResult] = useState(null); // { passed, actual, expected }
  const editorRef = useRef(null);

  useEffect(() => {
    if (examples && examples.length > 0 && examples[0].input) {
      setInputData(examples[0].input);
    }
  }, [examples]);

  useEffect(() => {
    const starter = boilerplate?.[languageId] || DEFAULT_CODE[languageId] || '';
    setCode(starter);
  }, [boilerplate]);

  const handleEditorDidMount = (editor) => { editorRef.current = editor; };

  const handleLanguageChange = (e) => {
    const newLangId = e.target.value;
    setLanguageId(newLangId);
    const starter = boilerplate?.[newLangId] || DEFAULT_CODE[newLangId] || '';
    setCode(starter);
    setOutput('');
    setVerdict(null);
    setSampleResult(null);
  };

  const getBackendLang = () => {
    const lang = LANGUAGES.find(l => l.id === languageId);
    return lang ? lang.backendId : languageId;
  };

  // Run with custom input
  const runCode = async () => {
    setIsRunning(true);
    setVerdict(null);
    setSampleResult(null);
    setTerminalTab('output');
    setOutput('Running code...\n');

    try {
      const response = await api.post('/api/submissions/run', {
        language: getBackendLang(),
        code,
        input: inputData
      });

      const { stdout, stderr, exception, executionTime } = response.data;
      let resultText = '';
      if (stderr || exception) resultText += `[Error]\n${stderr || exception}\n`;
      if (stdout) resultText += `${stdout}\n`;
      if (!resultText) resultText = '[Finished] Process exited with no output.';
      if (executionTime) resultText += `\nTime: ${executionTime}ms`;
      setOutput(resultText);
    } catch (error) {
      setOutput(`[Execution Failed]\n${error.response?.data?.error || error.message || 'Could not connect.'}`);
    } finally {
      setIsRunning(false);
    }
  };

  // Run against the selected sample test case and compare
  const runSampleTest = async () => {
    const sample = examples[activeTestTab];
    if (!sample) return;

    setIsRunning(true);
    setVerdict(null);
    setSampleResult(null);
    setTerminalTab('output');
    setOutput(`Running sample test case ${activeTestTab + 1}...\n`);

    try {
      const response = await api.post('/api/submissions/run', {
        language: getBackendLang(),
        code,
        input: sample.input
      });

      const { stdout, stderr, exception } = response.data;

      if (stderr || exception) {
        setOutput(`[Error]\n${stderr || exception}`);
        setSampleResult({ passed: false, actual: stderr || exception, expected: sample.output });
        return;
      }

      const actual = (stdout || '').trim();
      const expected = (sample.output || '').trim();
      const passed = actual === expected;

      setSampleResult({ passed, actual, expected });
      setVerdict(passed ? 'Sample Passed' : 'Sample Failed');

      let resultText = '';
      if (passed) {
        resultText = `✅ Sample Test Case ${activeTestTab + 1} PASSED\n\n`;
        resultText += `Input:\n${sample.input}\n\n`;
        resultText += `Expected: ${expected}\n`;
        resultText += `Got:      ${actual}`;
      } else {
        resultText = `❌ Sample Test Case ${activeTestTab + 1} FAILED\n\n`;
        resultText += `Input:\n${sample.input}\n\n`;
        resultText += `Expected: ${expected}\n`;
        resultText += `Got:      ${actual}`;
      }
      setOutput(resultText);
    } catch (error) {
      setOutput(`[Execution Failed]\n${error.response?.data?.error || error.message}`);
      setSampleResult({ passed: false, actual: 'Error', expected: sample.output });
    } finally {
      setIsRunning(false);
    }
  };

  // Submit against all hidden test cases
  const submitCode = async () => {
    if (!problemId) {
      setOutput('[Submit Error]\nNo problem ID found.');
      return;
    }
    setIsRunning(true);
    setVerdict(null);
    setSampleResult(null);
    setTerminalTab('output');
    setOutput('Submitting against all test cases...\n');

    try {
      const response = await api.post('/api/submissions/submit', {
        language: getBackendLang(),
        code,
        problemId
      });

      const { verdict: result, passedCount, totalCount, details } = response.data;
      setVerdict(result || 'Unknown');

      let outputText = `Verdict: ${result}`;
      if (passedCount !== undefined && totalCount !== undefined) {
        outputText += `\nTest Cases: ${passedCount}/${totalCount} passed`;
      }
      if (details) outputText += `\n${details}`;
      setOutput(outputText);
    } catch (error) {
      const errMsg = error.response?.data?.error || error.message || 'Submission failed.';
      setOutput(`[Submit Failed]\n${errMsg}`);
    } finally {
      setIsRunning(false);
    }
  };

  const isError = output.includes('[Error]') || output.includes('Failed');
  const isAccepted = verdict === 'Accepted' || verdict === 'Sample Passed';
  const hasSampleTests = examples && examples.length > 0;

  const wobbly = { borderRadius: radius.wobblySm };
  const tabBtn = (active) => ({
    display: 'flex', alignItems: 'center', gap: 6,
    padding: '8px 12px',
    fontFamily: 'var(--font-ui)', fontSize: '0.9rem',
    border: 'none', borderBottom: active ? '3px solid var(--accent)' : '3px solid transparent',
    background: active ? 'var(--bg-postit)' : 'transparent',
    color: active ? 'var(--text-1)' : 'var(--text-3)',
    cursor: 'pointer',
  });

  return (
    <div className="flex flex-col h-full" style={{ background: 'var(--bg-raised)', color: 'var(--text-1)' }}>
      <div className="flex items-center justify-between px-4 py-2.5 shrink-0" style={{ background: 'var(--bg-postit)', borderBottom: '2px dashed var(--border)' }}>
        <div className="relative">
          <select value={languageId} onChange={handleLanguageChange}
            className="input-field"
            style={{ width: 'auto', minHeight: 'auto', padding: '6px 32px 6px 12px', fontSize: '0.95rem', ...wobbly }}>
            {LANGUAGES.map(lang => (
              <option key={lang.id} value={lang.id}>{lang.name}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: 'var(--text-3)' }} strokeWidth={2.5} />
        </div>

        {verdict && (
          <div className={`badge ${isAccepted ? 'badge-neon' : 'badge-hot'}`} style={{ fontSize: '0.9rem', padding: '6px 12px' }}>
            {isAccepted ? <CheckCircle2 style={{ width: 16, height: 16 }} strokeWidth={2.5} /> : <XCircle style={{ width: 16, height: 16 }} strokeWidth={2.5} />}
            {verdict}
          </div>
        )}

        <div className="flex items-center gap-2">
          <button onClick={runCode} disabled={isRunning} className="btn-secondary" style={{ padding: '6px 14px', fontSize: '0.95rem', minHeight: 'auto', opacity: isRunning ? 0.5 : 1, ...wobbly }}>
            <Play style={{ width: 14, height: 14 }} strokeWidth={2.5} /> Run
          </button>
          <button onClick={submitCode} disabled={isRunning} className="btn-primary" style={{ padding: '6px 14px', fontSize: '0.95rem', minHeight: 'auto', opacity: isRunning ? 0.5 : 1, ...wobbly }}>
            <Send style={{ width: 14, height: 14 }} strokeWidth={2.5} /> Submit
          </button>
        </div>
      </div>

      <div className="flex-1 relative min-h-[50%]" style={{ border: '3px solid var(--border)', margin: '0 8px', ...wobbly }}>
        <Editor
          height="100%"
          language={languageId}
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value || '')}
          onMount={handleEditorDidMount}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            padding: { top: 16 },
            scrollBeyondLastLine: false,
            smoothScrolling: true,
            cursorBlinking: 'smooth',
            cursorSmoothCaretAnimation: 'on',
            formatOnPaste: true,
            renderLineHighlight: 'gutter',
            lineNumbersMinChars: 3,
          }}
        />
      </div>

      <div className="h-64 flex flex-col shrink-0 m-2 mt-0 card" style={{ padding: 0, overflow: 'hidden', ...wobbly }}>
        <div className="px-4 flex items-center justify-between" style={{ borderBottom: '2px dashed var(--border)', background: 'var(--bg-inset)' }}>
          <div className="flex">
            <button onClick={() => setTerminalTab('testcases')} style={tabBtn(terminalTab === 'testcases')}>
              <Beaker style={{ width: 14, height: 14 }} strokeWidth={2.5} /> Testcases
            </button>
            <button onClick={() => setTerminalTab('output')} style={tabBtn(terminalTab === 'output')}>
              <TerminalSquare style={{ width: 14, height: 14 }} strokeWidth={2.5} /> Output
            </button>
          </div>
          {isRunning && (
            <span style={{ color: 'var(--secondary)', fontFamily: 'var(--font-ui)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span className="sketch-spinner" style={{ width: 14, height: 14, borderWidth: 2 }} />
              Running...
            </span>
          )}
        </div>

        <div className="flex-1 overflow-hidden">
          {terminalTab === 'testcases' ? (
            <div className="flex flex-col h-full">
              {hasSampleTests ? (
                <>
                  <div className="flex items-center justify-between px-4 py-2" style={{ borderBottom: '1px dashed var(--border)' }}>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {examples.map((_, idx) => (
                        <button key={idx}
                          onClick={() => { setActiveTestTab(idx); setInputData(examples[idx].input || ''); setSampleResult(null); }}
                          className={activeTestTab === idx ? 'btn-primary' : 'btn-secondary'}
                          style={{ padding: '4px 10px', fontSize: '0.8rem', minHeight: 'auto', ...wobbly }}>
                          Case {idx + 1}
                        </button>
                      ))}
                    </div>
                    <button onClick={runSampleTest} disabled={isRunning} className="btn-secondary" style={{ padding: '4px 10px', fontSize: '0.8rem', minHeight: 'auto', color: 'var(--secondary)', opacity: isRunning ? 0.5 : 1, ...wobbly }}>
                      <FlaskConical style={{ width: 12, height: 12 }} strokeWidth={2.5} /> Run Sample
                    </button>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    <div>
                      <label style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-3)', marginBottom: 4, display: 'block' }}>Input</label>
                      <textarea value={inputData} onChange={(e) => setInputData(e.target.value)}
                        className="input-field"
                        style={{ minHeight: 50, padding: '10px', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', resize: 'none', ...wobbly }} />
                    </div>
                    {examples[activeTestTab]?.output && (
                      <div>
                        <label style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-3)', marginBottom: 4, display: 'block' }}>Expected Output</label>
                        <pre style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', background: 'var(--bg-inset)', padding: 10, border: '2px solid var(--secondary)', color: 'var(--secondary)', whiteSpace: 'pre-wrap', ...wobbly }}>
                          {examples[activeTestTab].output}
                        </pre>
                      </div>
                    )}
                    {sampleResult && (
                      <div className={`badge ${sampleResult.passed ? 'badge-neon' : 'badge-hot'}`} style={{ display: 'block', padding: 12, fontSize: '0.85rem' }}>
                        <div style={{ fontWeight: 700, marginBottom: 4 }}>
                          {sampleResult.passed ? '✅ Output matches!' : '❌ Output mismatch'}
                        </div>
                        <div>Your output: {sampleResult.actual}</div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center h-full" style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-4)' }}>
                  No sample test cases available.
                </div>
              )}
            </div>
          ) : (
            <div className="flex-1 p-3 overflow-y-auto h-full">
              {output ? (
                <pre style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', whiteSpace: 'pre-wrap', lineHeight: 1.6, color: isError ? 'var(--accent)' : 'var(--text-2)' }}>
                  {output}
                </pre>
              ) : (
                <div style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-4)', display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
                  Run or submit your code to see output.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
