import { useState, useEffect } from 'react';
import { Plus, Trash2, Shield, ChevronDown, X, CheckCircle, AlertCircle, FileText, Ban, UserCheck } from 'lucide-react';
import api from '../api/axios';
import { radius } from '../design-tokens';

const DIFFICULTY_BADGE = {
  easy: 'badge-easy',
  medium: 'badge-medium',
  hard: 'badge-hard',
};

export default function AdminPanel() {
  const [problems, setProblems] = useState([]);
  const [notification, setNotification] = useState(null);
  const [adminCode, setAdminCode] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [bannedUsers, setBannedUsers] = useState([]);
  const [isUnbanning, setIsUnbanning] = useState(null);

  // New problem form
  const [form, setForm] = useState({
    title: '',
    description: '',
    difficulty: 'easy',
    tags: '',
    constraints: '',
    examples: [{ input: '', output: '', explanation: '' }],
    testCases: [{ input: '', output: '' }],
    boilerplate: { javascript: '', python: '', cpp: '' },
  });

  const wobbly = { borderRadius: radius.wobblyMd };
  const wobblySm = { borderRadius: radius.wobblySm };

  useEffect(() => {
    fetchProblems();
    fetchBannedUsers();
  }, []);

  const fetchProblems = async () => {
    try {
      const res = await api.get('/api/admin/problems');
      setProblems(res.data);
    } catch (err) {
      console.error('Failed to fetch problems', err);
    }
  };

  const fetchBannedUsers = async () => {
    try {
      const res = await api.get('/api/admin/banned-users');
      setBannedUsers(res.data || []);
    } catch (err) {
      console.error('Failed to fetch banned users', err);
    }
  };

  const handleUnban = async (userId, username) => {
    if (!adminCode) { notify('Enter admin code first', true); return; }
    setIsUnbanning(userId);
    try {
      await api.post(`/api/admin/unban/${userId}`, { adminCode });
      notify(`${username} has been unbanned.`);
      fetchBannedUsers();
    } catch (err) {
      notify(err.response?.data?.error || 'Failed to unban user', true);
    } finally {
      setIsUnbanning(null);
    }
  };

  const notify = (msg, isError = false) => {
    setNotification({ msg, isError });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleFormChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleExampleChange = (idx, field, value) => {
    const updated = [...form.examples];
    updated[idx][field] = value;
    setForm(prev => ({ ...prev, examples: updated }));
  };

  const handleTestCaseChange = (idx, field, value) => {
    const updated = [...form.testCases];
    updated[idx][field] = value;
    setForm(prev => ({ ...prev, testCases: updated }));
  };

  const addExample = () => {
    setForm(prev => ({ ...prev, examples: [...prev.examples, { input: '', output: '', explanation: '' }] }));
  };

  const removeExample = (idx) => {
    if (form.examples.length <= 1) return;
    setForm(prev => ({ ...prev, examples: prev.examples.filter((_, i) => i !== idx) }));
  };

  const addTestCase = () => {
    setForm(prev => ({ ...prev, testCases: [...prev.testCases, { input: '', output: '' }] }));
  };

  const removeTestCase = (idx) => {
    if (form.testCases.length <= 1) return;
    setForm(prev => ({ ...prev, testCases: prev.testCases.filter((_, i) => i !== idx) }));
  };

  const handleSubmit = async () => {
    if (!adminCode) { notify('Enter admin code', true); return; }
    if (!form.title || !form.description) { notify('Title and description are required', true); return; }
    if (form.testCases.some(tc => !tc.input || !tc.output)) { notify('All test cases need input and output', true); return; }

    setIsSaving(true);
    try {
      const payload = {
        adminCode,
        title: form.title,
        description: form.description,
        difficulty: form.difficulty,
        tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
        constraints: form.constraints.split('\n').map(c => c.trim()).filter(Boolean),
        examples: form.examples.filter(e => e.input || e.output),
        testCases: form.testCases,
        boilerplate: form.boilerplate,
      };

      await api.post('/api/admin/problems', payload);
      notify('Problem created successfully!');
      setIsAdding(false);
      setForm({
        title: '', description: '', difficulty: 'easy', tags: '', constraints: '',
        examples: [{ input: '', output: '', explanation: '' }],
        testCases: [{ input: '', output: '' }],
        boilerplate: { javascript: '', python: '', cpp: '' },
      });
      fetchProblems();
    } catch (err) {
      notify(err.response?.data?.error || 'Failed to create problem', true);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!adminCode) { notify('Enter admin code first', true); return; }
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      await api.delete(`/api/admin/problems/${id}`, { data: { adminCode } });
      notify(`Deleted "${title}"`);
      fetchProblems();
    } catch (err) {
      notify(err.response?.data?.error || 'Delete failed', true);
    }
  };

  return (
    <div className="page-wrap page-enter" style={{ maxWidth: 1024 }}>
      {/* Notification */}
      {notification && (
        <div
          className={`fixed top-20 right-8 z-50 p-4 font-medium border-2 card flex items-center gap-2 ${notification.isError ? 'badge-hot' : 'badge-neon'}`}
          style={{ ...wobbly, animation: 'enter-up 0.3s ease', fontFamily: 'var(--font-ui)', fontSize: '1rem' }}
        >
          {notification.isError ? <AlertCircle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
          {notification.msg}
        </div>
      )}

      {/* Header */}
      <div className="mb-10">
        <div className="section-label" style={{ marginBottom: '0.75rem' }}>Administration</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 700, color: 'var(--text-1)', marginBottom: '0.5rem' }}>
          Admin <span style={{ color: 'var(--accent)' }}>Panel</span>
        </h1>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: '1.1rem', color: 'var(--text-3)' }}>Manage problems, test cases, and content.</p>
      </div>

      {/* Admin code input */}
      <div className="card p-6 mb-8" style={wobbly}>
        <div className="flex items-center gap-2.5 mb-4">
          <div className="icon-circle w-8 h-8">
            <Shield className="w-4 h-4" style={{ color: 'var(--secondary)' }} />
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-1)' }}>Admin Authentication</h3>
        </div>
        <div className="flex gap-3 max-w-md">
          <input
            type="password"
            value={adminCode}
            onChange={(e) => setAdminCode(e.target.value)}
            placeholder="Enter admin code..."
            className="input-field flex-1 font-mono text-sm"
          />
          <div className={`badge flex items-center gap-1.5 px-4 ${adminCode ? 'badge-neon' : ''}`} style={{ fontSize: '0.9rem', background: adminCode ? undefined : 'var(--bg-inset)' }}>
            {adminCode ? <CheckCircle className="w-3.5 h-3.5" /> : <Shield className="w-3.5 h-3.5" />}
            {adminCode ? 'Set' : 'Locked'}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between mb-6">
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-1)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <FileText className="w-5 h-5" style={{ color: 'var(--secondary)' }} />
          Problems ({problems.length})
        </h2>
        <button onClick={() => setIsAdding(!isAdding)} className={isAdding ? 'btn-secondary' : 'btn-primary'}>
          {isAdding ? <><X className="w-4 h-4" /> Cancel</> : <><Plus className="w-4 h-4" /> Add Problem</>}
        </button>
      </div>

      {/* Add Problem Form */}
      {isAdding && (
        <div className="card p-6 mb-8 space-y-5" style={{ ...wobbly, animation: 'enter-up 0.3s ease' }}>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label style={{ fontFamily: 'var(--font-ui)', fontSize: '0.9rem', color: 'var(--text-3)', marginBottom: 6, display: 'block' }}>Title *</label>
              <input value={form.title} onChange={e => handleFormChange('title', e.target.value)} className="input-field" placeholder="Two Sum" />
            </div>
            <div className="flex gap-3">
              <div className="flex-1">
                <label style={{ fontFamily: 'var(--font-ui)', fontSize: '0.9rem', color: 'var(--text-3)', marginBottom: 6, display: 'block' }}>Difficulty *</label>
                <div className="relative">
                  <select value={form.difficulty} onChange={e => handleFormChange('difficulty', e.target.value)}
                    className="input-field appearance-none pr-8 cursor-pointer">
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: 'var(--text-3)' }} />
                </div>
              </div>
              <div className="flex-1">
                <label style={{ fontFamily: 'var(--font-ui)', fontSize: '0.9rem', color: 'var(--text-3)', marginBottom: 6, display: 'block' }}>Tags (comma-sep)</label>
                <input value={form.tags} onChange={e => handleFormChange('tags', e.target.value)} className="input-field" placeholder="Array, Hash Table" />
              </div>
            </div>
          </div>

          <div>
            <label style={{ fontFamily: 'var(--font-ui)', fontSize: '0.9rem', color: 'var(--text-3)', marginBottom: 6, display: 'block' }}>Description *</label>
            <textarea value={form.description} onChange={e => handleFormChange('description', e.target.value)}
              className="input-field h-24 resize-y py-3" placeholder="Given an array of integers..." />
          </div>

          <div>
            <label style={{ fontFamily: 'var(--font-ui)', fontSize: '0.9rem', color: 'var(--text-3)', marginBottom: 6, display: 'block' }}>Constraints (one per line)</label>
            <textarea value={form.constraints} onChange={e => handleFormChange('constraints', e.target.value)}
              className="input-field h-16 resize-y py-3 font-mono text-xs" placeholder={"1 <= n <= 10^4\n-10^9 <= nums[i] <= 10^9"} />
          </div>

          {/* Examples */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label style={{ fontFamily: 'var(--font-ui)', fontSize: '0.9rem', color: 'var(--text-3)' }}>Sample Examples</label>
              <button onClick={addExample} className="sketch-link" style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)' }}>
                <Plus className="w-3 h-3" /> Add
              </button>
            </div>
            {form.examples.map((ex, idx) => (
              <div key={idx} className="card p-4 mb-3 relative" style={{ ...wobblySm, background: 'var(--bg-inset)', boxShadow: 'none' }}>
                {form.examples.length > 1 && (
                  <button onClick={() => removeExample(idx)} className="absolute top-2 right-2 transition-colors" style={{ color: 'var(--text-4)' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-4)'}>
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-2)', marginBottom: 8 }}>Example {idx + 1}</div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label style={{ fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-3)', marginBottom: 4, display: 'block' }}>Input</label>
                    <textarea value={ex.input} onChange={e => handleExampleChange(idx, 'input', e.target.value)}
                      className="input-field h-16 resize-y py-2 font-mono text-xs" placeholder={"4\n2 7 11 15\n9"} />
                  </div>
                  <div>
                    <label style={{ fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-3)', marginBottom: 4, display: 'block' }}>Expected Output</label>
                    <textarea value={ex.output} onChange={e => handleExampleChange(idx, 'output', e.target.value)}
                      className="input-field h-16 resize-y py-2 font-mono text-xs" placeholder="0 1" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Test Cases */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label style={{ fontFamily: 'var(--font-ui)', fontSize: '0.9rem', color: 'var(--text-3)' }}>Test Cases *</label>
              <button onClick={addTestCase} className="sketch-link" style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-ui)' }}>
                <Plus className="w-3 h-3" /> Add
              </button>
            </div>
            {form.testCases.map((tc, idx) => (
              <div key={idx} className="card p-4 mb-3 relative" style={{ ...wobblySm, background: 'var(--bg-inset)', boxShadow: 'none' }}>
                {form.testCases.length > 1 && (
                  <button onClick={() => removeTestCase(idx)} className="absolute top-2 right-2 transition-colors" style={{ color: 'var(--text-4)' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-4)'}>
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-2)', marginBottom: 8 }}>Test Case {idx + 1}</div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label style={{ fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-3)', marginBottom: 4, display: 'block' }}>Input *</label>
                    <textarea value={tc.input} onChange={e => handleTestCaseChange(idx, 'input', e.target.value)}
                      className="input-field h-16 resize-y py-2 font-mono text-xs" />
                  </div>
                  <div>
                    <label style={{ fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-3)', marginBottom: 4, display: 'block' }}>Expected Output *</label>
                    <textarea value={tc.output} onChange={e => handleTestCaseChange(idx, 'output', e.target.value)}
                      className="input-field h-16 resize-y py-2 font-mono text-xs" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Boilerplate */}
          <div>
            <label style={{ fontFamily: 'var(--font-ui)', fontSize: '0.9rem', color: 'var(--text-3)', marginBottom: 12, display: 'block' }}>Boilerplate Code (optional)</label>
            <div className="space-y-3">
              {['javascript', 'python', 'cpp'].map(lang => (
                <div key={lang}>
                  <label style={{ fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-3)', marginBottom: 4, display: 'block', textTransform: 'capitalize' }}>{lang}</label>
                  <textarea
                    value={form.boilerplate[lang]}
                    onChange={e => setForm(prev => ({ ...prev, boilerplate: { ...prev.boilerplate, [lang]: e.target.value } }))}
                    className="input-field h-20 resize-y py-2 font-mono text-xs"
                    placeholder={`// ${lang} starter code...`}
                  />
                </div>
              ))}
            </div>
          </div>

          <button onClick={handleSubmit} disabled={isSaving} className="btn-primary w-full py-3 text-base disabled:opacity-50">
            {isSaving ? 'Creating...' : <><Plus className="w-4 h-4" /> Create Problem</>}
          </button>
        </div>
      )}

      {/* Problems list */}
      <div className="space-y-2">
        {problems.length === 0 ? (
          <div className="card p-10 text-center" style={{ ...wobbly, fontFamily: 'var(--font-ui)', color: 'var(--text-3)' }}>No problems found in database.</div>
        ) : (
          problems.map((p) => (
            <div key={p._id} className="card p-4 flex items-center justify-between" style={wobblySm}>
              <div className="flex items-center gap-4 min-w-0">
                <span className={`badge ${DIFFICULTY_BADGE[p.difficulty] || DIFFICULTY_BADGE.easy} capitalize`} style={{ fontSize: '0.75rem' }}>
                  {p.difficulty}
                </span>
                <div className="min-w-0">
                  <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-1)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.title}</h4>
                  <div className="flex items-center gap-3 flex-wrap" style={{ fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-3)', marginTop: 2 }}>
                    <span>{p.testCaseCount} test cases</span>
                    <span>{p.exampleCount} examples</span>
                    {p.tags?.length > 0 && <span>{p.tags.join(', ')}</span>}
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleDelete(p._id, p.title)}
                className="p-2 transition-colors"
                style={{ color: 'var(--text-4)', borderRadius: radius.wobblySm }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-4)'}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Banned Users */}
      <div className="card p-6 mt-8" style={wobbly}>
        <div className="flex items-center gap-2.5 mb-6 pb-4" style={{ borderBottom: '2px dashed var(--border)' }}>
          <div className="icon-circle w-8 h-8" style={{ borderColor: 'var(--accent)' }}>
            <Ban className="w-4 h-4" style={{ color: 'var(--accent)' }} />
          </div>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-1)' }}>Banned Users</h3>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-3)' }}>Auto-banned users with career suspicion &gt; 60%. Enter admin code above to unban.</p>
          </div>
          <span className="badge badge-hot ml-auto" style={{ fontSize: '0.85rem' }}>{bannedUsers.length}</span>
        </div>
        {bannedUsers.length === 0 ? (
          <div className="text-center py-8" style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-3)', fontSize: '0.95rem' }}>🛡️ No banned users. All clear!</div>
        ) : (
          <div className="space-y-3">
            {bannedUsers.map(u => (
              <div key={u._id} className="card p-4 flex items-center justify-between" style={{ ...wobblySm, background: 'rgba(255, 77, 77, 0.05)', borderColor: 'var(--accent)' }}>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-1)' }}>{u.username}</p>
                    <span className="badge badge-hot" style={{ fontSize: '0.7rem' }}>Banned</span>
                  </div>
                  <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: 4 }}>{u.email}</p>
                  <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--accent)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.banReason}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-3)' }}>Career suspicion: <span style={{ fontWeight: 700, color: 'var(--accent)' }}>{u.careerSuspicion}%</span></span>
                    {u.bannedAt && <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-4)' }}>{new Date(u.bannedAt).toLocaleDateString()}</span>}
                  </div>
                </div>
                <button
                  onClick={() => handleUnban(u._id, u.username)}
                  disabled={isUnbanning === u._id || !adminCode}
                  className="btn-secondary ml-4 shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ padding: '6px 12px', fontSize: '0.85rem', minHeight: 'auto' }}
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  {isUnbanning === u._id ? 'Unbanning...' : 'Unban'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
