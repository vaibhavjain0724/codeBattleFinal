import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Tag, HelpCircle, FileText, CheckSquare, Clock } from 'lucide-react';
import CodeEditor from '../components/CodeEditor';
import api from '../api/axios';
import { radius } from '../design-tokens';

const DIFFICULTY_BADGE = {
  easy: 'badge-easy',
  medium: 'badge-medium',
  hard: 'badge-hard',
};

export default function ProblemSolve() {
  const { problemId } = useParams();
  const [problem, setProblem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    const fetchProblem = async () => {
      try {
        setIsLoading(true);
        const res = await api.get(`/api/problems/${problemId}`);
        setProblem(res.data);
      } catch (err) {
        console.error('Failed to fetch problem', err);
        setError('Could not load problem details.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProblem();
  }, [problemId]);

  if (isLoading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <div className="sketch-spinner" />
      </div>
    );
  }

  if (error && !problem) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <div className="text-center">
          <p style={{ color: 'var(--accent)', fontFamily: 'var(--font-ui)', marginBottom: '1rem' }}>{error}</p>
          <Link to="/practice" className="btn-primary">Back to Practice</Link>
        </div>
      </div>
    );
  }

  const diffKey = problem.difficulty?.toLowerCase() || 'easy';
  const wobbly = { borderRadius: radius.wobblyMd };

  const tabStyle = (active) => ({
    padding: '10px 14px',
    fontFamily: 'var(--font-ui)',
    fontSize: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    border: 'none',
    borderBottom: active ? '3px solid var(--accent)' : '3px solid transparent',
    background: active ? 'var(--bg-postit)' : 'transparent',
    color: active ? 'var(--text-1)' : 'var(--text-3)',
    cursor: 'pointer',
    transition: 'all 0.1s',
  });

  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden gap-0" style={{ background: 'var(--bg)' }}>
      <div className="w-1/2 flex flex-col card" style={{ borderRadius: 0, borderTop: 'none', borderBottom: 'none', borderLeft: 'none', boxShadow: 'none', ...wobbly }}>
        <div className="flex flex-col border-b-2 border-dashed" style={{ borderColor: 'var(--border)', background: 'var(--bg-raised)', position: 'sticky', top: 0, zIndex: 20 }}>
          <div className="p-4">
            <Link to="/practice" className="btn-secondary" style={{ padding: '6px 14px', fontSize: '0.95rem', minHeight: 'auto', display: 'inline-flex', ...wobbly }}>
              <ArrowLeft style={{ width: 16, height: 16, marginRight: 6 }} strokeWidth={2.5} /> Back
            </Link>
          </div>
          <div className="flex px-4 gap-1">
            <button onClick={() => setActiveTab('description')} style={tabStyle(activeTab === 'description')}>
              <FileText style={{ width: 16, height: 16 }} strokeWidth={2.5} /> Description
            </button>
            <button onClick={() => setActiveTab('submissions')} style={tabStyle(activeTab === 'submissions')}>
              <CheckSquare style={{ width: 16, height: 16 }} strokeWidth={2.5} /> Submissions
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {activeTab === 'description' ? (
            <div className="p-6 md:p-8 page-enter">
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-1)' }}>
                {problem.title}
              </h1>
              <div className="flex flex-wrap items-center gap-2 mb-8">
                <span className={`badge ${DIFFICULTY_BADGE[diffKey] || 'badge-easy'}`}>{problem.difficulty}</span>
                {problem.tags?.map(tag => (
                  <span key={tag} className="badge" style={{ background: 'var(--bg-inset)', fontSize: '0.8rem' }}>
                    <Tag style={{ width: 12, height: 12 }} strokeWidth={2.5} /> {tag}
                  </span>
                ))}
              </div>

              <div style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-2)', lineHeight: 1.7, whiteSpace: 'pre-wrap', marginBottom: '2.5rem', fontSize: '1.05rem' }}>
                {problem.description}
              </div>

              {problem.examples?.length > 0 && (
                <div style={{ marginBottom: '2.5rem' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, marginBottom: '1rem' }}>
                    <HelpCircle style={{ width: 20, height: 20, color: 'var(--secondary)' }} strokeWidth={2.5} /> Examples
                  </h3>
                  {problem.examples.map((ex, idx) => (
                    <div key={idx} className="card" style={{ padding: '1.25rem', marginBottom: '1rem', background: 'var(--bg-inset)', ...wobbly }}>
                      <p style={{ marginBottom: '0.75rem' }}>
                        <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, color: 'var(--text-3)', marginRight: 8 }}>Input:</span>
                        <code style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', background: 'var(--bg-raised)', padding: '4px 8px', border: '1px solid var(--border)', borderRadius: radius.wobblySm, whiteSpace: 'pre-wrap' }}>{ex.input}</code>
                      </p>
                      <p style={{ marginBottom: ex.explanation ? '0.75rem' : 0 }}>
                        <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, color: 'var(--text-3)', marginRight: 8 }}>Output:</span>
                        <code style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', background: 'var(--bg-raised)', padding: '4px 8px', border: '1px solid var(--secondary)', borderRadius: radius.wobblySm, color: 'var(--secondary)', whiteSpace: 'pre-wrap' }}>{ex.output}</code>
                      </p>
                      {ex.explanation && (
                        <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '2px dashed var(--border)' }}>
                          <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, color: 'var(--text-3)' }}>Explanation: </span>
                          <span style={{ color: 'var(--text-2)' }}>{ex.explanation}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {problem.constraints?.length > 0 && (
                <div className="card" style={{ padding: '1.25rem', background: 'var(--bg-postit)', ...wobbly }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '0.75rem' }}>Constraints</h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {problem.constraints.map((c, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '0.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--text-2)' }}>
                        <span style={{ color: 'var(--accent)' }}>•</span>
                        <code>{c}</code>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="p-8 flex flex-col items-center justify-center h-full text-center">
              <div className="icon-circle" style={{ width: 64, height: 64, marginBottom: '1rem' }}>
                <Clock style={{ width: 28, height: 28, color: 'var(--text-4)' }} strokeWidth={2.5} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>No Submissions Yet</h3>
              <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-3)' }}>Run your code and submit to see past attempts here.</p>
            </div>
          )}
        </div>
      </div>

      <div className="w-1/2 flex flex-col relative overflow-hidden" style={{ borderLeft: '3px solid var(--border)' }}>
        <CodeEditor boilerplate={problem?.boilerplate} problemId={problem?._id} examples={problem?.examples || []} />
      </div>
    </div>
  );
}
