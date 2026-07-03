import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Sparkles, Tag, CheckCircle2, Circle, ChevronRight, Layers } from 'lucide-react';
import api from '../api/axios';
import { radius } from '../design-tokens';

const DIFFICULTY_BADGE = {
  easy: 'badge-easy',
  medium: 'badge-medium',
  hard: 'badge-hard',
};

export default function Practice() {
  const [problems, setProblems] = useState([]);
  const [solvedIds, setSolvedIds] = useState([]);
  const [tags, setTags] = useState([]);
  const [selectedTag, setSelectedTag] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const userRes = await api.get('/api/users/me');
        if (userRes.data?.practiceSolved) setSolvedIds(userRes.data.practiceSolved);
        const problemsRes = await api.get('/api/problems');
        setProblems(problemsRes.data);
        const tagsRes = await api.get('/api/problems/tags');
        setTags(tagsRes.data);
      } catch (err) {
        console.error('Failed to load practice data', err);
        setError('Failed to load problems. Please make sure the server is running.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <div className="sketch-spinner" />
      </div>
    );
  }

  const filteredProblems = problems.filter(prob => {
    const matchesTag = selectedTag === 'All' || (prob.tags && prob.tags.includes(selectedTag));
    const matchesDifficulty = selectedDifficulty === 'All' || prob.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();
    const matchesSearch = prob.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prob.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesDifficulty && matchesSearch;
  });

  const wobbly = { borderRadius: radius.wobblyMd };

  return (
    <div className="page-wrap page-enter" style={{ maxWidth: 1280 }}>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-6">
        <div>
          <div className="section-label" style={{ marginBottom: '0.75rem' }}>Practice Arena</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, color: 'var(--text-1)' }}>
            Challenge <span style={{ color: 'var(--accent)' }}>Directory</span>
          </h1>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: '1.1rem', color: 'var(--text-3)', marginTop: '0.5rem' }}>
            Sharpen your algorithms. Build muscle memory. Conquer the leaderboard.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--text-4)' }} strokeWidth={2.5} />
          <input
            type="text"
            placeholder="Search problems..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field"
            style={{ paddingLeft: '2.5rem', ...wobbly }}
          />
        </div>
      </div>

      {error && (
        <div className="badge badge-hot" style={{ padding: '12px 16px', marginBottom: '1.5rem', display: 'block', fontSize: '1rem' }}>
          {error}
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-6 items-stretch">
        <div className="w-full lg:w-64 shrink-0">
          <div className="card" style={{ padding: '1.25rem', ...wobbly }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Layers style={{ width: 16, height: 16 }} strokeWidth={2.5} /> Topics
            </h3>
            <div className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
              <button
                onClick={() => setSelectedTag('All')}
                className={selectedTag === 'All' ? 'btn-primary' : 'btn-secondary'}
                style={{ padding: '8px 14px', fontSize: '0.95rem', minHeight: 'auto', justifyContent: 'space-between', ...wobbly }}
              >
                <span>All Topics</span>
                <span className="badge" style={{ marginLeft: 8, fontSize: '0.75rem' }}>{problems.length}</span>
              </button>
              {tags.map(t => (
                <button
                  key={t.name}
                  onClick={() => setSelectedTag(t.name)}
                  className={selectedTag === t.name ? 'btn-primary' : 'btn-secondary'}
                  style={{ padding: '8px 14px', fontSize: '0.95rem', minHeight: 'auto', justifyContent: 'space-between', ...wobbly }}
                >
                  <span className="truncate">{t.name}</span>
                  <span className="badge" style={{ marginLeft: 8, fontSize: '0.75rem' }}>{t.count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-4">
          <div className="card" style={{ padding: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', ...wobbly }}>
            <div className="flex items-center gap-1.5 flex-wrap">
              {['All', 'Easy', 'Medium', 'Hard'].map(diff => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  className={selectedDifficulty === diff ? 'btn-primary' : 'btn-secondary'}
                  style={{ padding: '6px 14px', fontSize: '0.9rem', minHeight: 'auto', ...wobbly }}
                >
                  {diff}
                </button>
              ))}
            </div>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.9rem', color: 'var(--text-3)', marginRight: '0.5rem' }}>
              {filteredProblems.length} challenge{filteredProblems.length !== 1 ? 's' : ''}
            </span>
          </div>

          <div className="card" style={{ overflow: 'hidden', ...wobbly }}>
            {filteredProblems.length === 0 ? (
              <div style={{ padding: '4rem', textAlign: 'center', fontFamily: 'var(--font-ui)', color: 'var(--text-3)' }}>
                No problems found matching the selected filters.
              </div>
            ) : (
              <div>
                {filteredProblems.map((prob) => {
                  const isSolved = solvedIds.includes(prob._id);
                  const diffKey = prob.difficulty?.toLowerCase() || 'easy';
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
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-inset)'; e.currentTarget.style.transform = 'rotate(0.3deg)'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'none'; }}
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        {isSolved ? (
                          <CheckCircle2 style={{ width: 22, height: 22, color: 'var(--secondary)', flexShrink: 0 }} strokeWidth={2.5} />
                        ) : (
                          <Circle style={{ width: 22, height: 22, color: 'var(--text-4)', flexShrink: 0 }} strokeWidth={2.5} />
                        )}
                        <div className="min-w-0">
                          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-1)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {prob.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 mt-1">
                            <span className={`badge ${DIFFICULTY_BADGE[diffKey] || 'badge-easy'}`}>{prob.difficulty}</span>
                            {prob.tags?.map(tag => (
                              <span key={tag} className="badge" style={{ fontSize: '0.75rem', background: 'var(--bg-inset)' }}>
                                <Tag style={{ width: 10, height: 10 }} strokeWidth={2.5} /> {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <ChevronRight style={{ width: 18, height: 18, color: 'var(--text-4)', flexShrink: 0 }} strokeWidth={2.5} className="group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
