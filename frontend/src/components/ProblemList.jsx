import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, CheckCircle2, Circle } from 'lucide-react';
import api from '../api/axios';
import { radius } from '../design-tokens';

const DIFFICULTY_BADGE = {
  easy: 'badge-easy',
  medium: 'badge-medium',
  hard: 'badge-hard',
};

const DIFFICULTY_COLOR = {
  easy: 'var(--easy)',
  medium: 'var(--medium)',
  hard: 'var(--hard)',
};

export default function ProblemList({ difficulty, solvedIds = [] }) {
  const [problems, setProblems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const diffKey = difficulty?.toLowerCase() || 'easy';
  const badgeClass = DIFFICULTY_BADGE[diffKey] || DIFFICULTY_BADGE.easy;
  const accentColor = DIFFICULTY_COLOR[diffKey] || DIFFICULTY_COLOR.easy;
  const wobbly = { borderRadius: radius.wobblyMd };

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        setIsLoading(true);
        // The backend endpoint defined in the requirements
        const res = await api.get(`/api/problems/difficulty/${difficulty}`);
        // Ensure problems is an array even if response structure varies slightly
        const data = Array.isArray(res.data) ? res.data : (res.data.problems || []);
        setProblems(data);
      } catch (err) {
        console.error(`Failed to fetch ${difficulty} problems`, err);
        setError(`Could not load ${difficulty} problems.`);
        setProblems([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProblems();
  }, [difficulty]);

  if (isLoading) {
    return (
      <div className="card flex justify-center items-center p-12" style={wobbly}>
        <div className="sketch-spinner" />
      </div>
    );
  }

  const solvedCount = problems.filter(p => solvedIds.includes(p._id)).length;

  return (
    <div
      className="card overflow-hidden flex flex-col h-full"
      style={{ ...wobbly, animation: 'enter-up 0.5s ease forwards' }}
    >
      {/* Header */}
      <div style={{ borderBottom: '2px dashed var(--border)', padding: '1.25rem', background: 'var(--bg-postit)' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="icon-circle w-9 h-9" style={{ borderColor: accentColor }}>
              <span className={`badge ${badgeClass}`} style={{ border: 'none', padding: '2px 6px', fontSize: '0.7rem' }}>
                {difficulty[0]?.toUpperCase()}
              </span>
            </div>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-1)', textTransform: 'capitalize' }}>
                {difficulty}
              </h3>
              <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-3)' }}>
                {solvedCount}/{problems.length} solved
              </p>
            </div>
          </div>
          <span className="badge" style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 700 }}>
            {problems.length}
          </span>
        </div>
      </div>

      {/* Problem list */}
      <div className="flex-1 overflow-y-auto">
        {error && problems.length === 0 ? (
          <div className="p-8 text-center badge badge-hot" style={{ margin: '1rem', fontSize: '0.95rem' }}>{error}</div>
        ) : problems.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', fontFamily: 'var(--font-ui)', color: 'var(--text-3)', fontSize: '0.95rem' }}>
            No {difficulty} problems found.
          </div>
        ) : (
          <div>
            {problems.map((prob, index) => {
              const isSolved = solvedIds.includes(prob._id);
              return (
                <Link
                  key={prob._id}
                  to={`/practice/${prob._id}`}
                  className="group"
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '1rem 1.25rem',
                    borderBottom: '2px dashed var(--border)',
                    textDecoration: 'none',
                    transition: 'background 0.1s, transform 0.1s',
                    animationDelay: `${index * 0.05}s`,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-inset)'; e.currentTarget.style.transform = 'rotate(0.3deg)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'none'; }}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="shrink-0">
                      {isSolved ? (
                        <CheckCircle2 style={{ width: 22, height: 22, color: 'var(--secondary)', flexShrink: 0 }} strokeWidth={2.5} />
                      ) : (
                        <Circle style={{ width: 22, height: 22, color: 'var(--text-4)', flexShrink: 0 }} strokeWidth={2.5} />
                      )}
                    </div>

                    <div className="min-w-0">
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-1)', lineHeight: 1.3, marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {prob.title}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {prob.tags && prob.tags.map(tag => (
                          <span key={tag} className="badge" style={{ fontSize: '0.7rem', background: 'var(--bg-inset)' }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <ChevronRight
                    className="h-4 w-4 shrink-0 group-hover:translate-x-0.5 transition-transform"
                    style={{ color: 'var(--text-4)' }}
                    strokeWidth={2.5}
                  />
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
