import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Plus, Send, Clock, Trash2, ChevronDown, ChevronUp, X, MessageCircle, User } from 'lucide-react';
import api from '../api/axios';
import { radius } from '../design-tokens';

const TAGS = [
  { id: 'all', label: 'All', badge: 'badge' },
  { id: 'general', label: 'General', badge: 'badge-neon' },
  { id: 'help', label: 'Help', badge: 'badge-amber' },
  { id: 'question', label: 'Question', badge: 'badge-ice' },
  { id: 'showoff', label: 'Show Off', badge: 'badge-easy' },
  { id: 'bug', label: 'Bug Report', badge: 'badge-hot' },
];

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function timeRemaining(dateStr) {
  const created = new Date(dateStr).getTime();
  const expires = created + 24 * 60 * 60 * 1000;
  const remaining = expires - Date.now();
  if (remaining <= 0) return 'expiring...';
  const hrs = Math.floor(remaining / 3600000);
  const mins = Math.floor((remaining % 3600000) / 60000);
  return `${hrs}h ${mins}m left`;
}

export default function Forum() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTag, setActiveTag] = useState('all');
  const [showCreate, setShowCreate] = useState(false);
  const [expandedPost, setExpandedPost] = useState(null);
  const [replyInputs, setReplyInputs] = useState({});
  const [notification, setNotification] = useState(null);

  // Create form
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [postTag, setPostTag] = useState('general');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Current user ID from token
  const getUserId = () => {
    const token = localStorage.getItem('token');
    if (token) {
      try { return JSON.parse(atob(token.split('.')[1])).userId; } catch(e) {}
    }
    return null;
  };
  const userId = getUserId();

  const notify = (msg, isError = false) => {
    setNotification({ msg, isError });
    setTimeout(() => setNotification(null), 3500);
  };

  const fetchPosts = async () => {
    try {
      const params = activeTag !== 'all' ? `?tag=${activeTag}` : '';
      const res = await api.get(`/api/posts${params}`);
      setPosts(res.data);
    } catch (err) {
      console.error('Failed to fetch posts', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchPosts, 30000);
    return () => clearInterval(interval);
  }, [activeTag]);

  const handleCreatePost = async () => {
    if (!localStorage.getItem('token')) { navigate('/login'); return; }
    if (!title.trim() || !content.trim()) { notify('Title and content required', true); return; }

    setIsSubmitting(true);
    try {
      await api.post('/api/posts', { title: title.trim(), content: content.trim(), tag: postTag });
      notify('Post created!');
      setTitle(''); setContent(''); setShowCreate(false);
      fetchPosts();
    } catch (err) {
      notify(err.response?.data?.error || 'Failed to create post', true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReply = async (postId) => {
    if (!localStorage.getItem('token')) { navigate('/login'); return; }
    const replyText = replyInputs[postId]?.trim();
    if (!replyText) return;

    try {
      await api.post(`/api/posts/${postId}/reply`, { content: replyText });
      setReplyInputs(prev => ({ ...prev, [postId]: '' }));
      fetchPosts();
    } catch (err) {
      notify('Failed to post reply', true);
    }
  };

  const handleDelete = async (postId) => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await api.delete(`/api/posts/${postId}`);
      notify('Post deleted');
      fetchPosts();
    } catch (err) {
      notify(err.response?.data?.error || 'Delete failed', true);
    }
  };

  const getTagBadge = (tag) => TAGS.find(t => t.id === tag)?.badge || TAGS[0].badge;
  const wobbly = { borderRadius: radius.wobblyMd };

  if (isLoading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <div className="sketch-spinner" />
      </div>
    );
  }

  return (
    <div className="page-wrap-narrow page-enter" style={{ maxWidth: 896 }}>
      {/* Notification */}
      {notification && (
        <div
          className={`fixed top-20 right-8 z-50 p-4 font-medium border-2 card ${notification.isError ? 'badge-hot' : 'badge-neon'}`}
          style={{ ...wobbly, animation: 'enter-up 0.3s ease', fontFamily: 'var(--font-ui)', fontSize: '1rem' }}
        >
          {notification.msg}
        </div>
      )}

      {/* Header */}
      <div className="text-center mb-10">
        <div className="section-label" style={{ margin: '0 auto 1rem' }}>Community</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, color: 'var(--text-1)', marginBottom: '0.75rem' }}>
          Discussion <span style={{ color: 'var(--accent)' }}>Forum</span>
        </h1>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: '1.1rem', color: 'var(--text-3)', maxWidth: 480, margin: '0 auto' }}>
          Share ideas, ask for help, and connect. Posts auto-expire after 24 hours.
        </p>
      </div>

      {/* Controls: Tag filter + Create button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap items-center gap-1.5">
          {TAGS.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTag(t.id)}
              className={activeTag === t.id ? 'btn-primary' : 'btn-secondary'}
              style={{ padding: '6px 14px', fontSize: '0.9rem', minHeight: 'auto', borderRadius: radius.wobblySm }}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button onClick={() => setShowCreate(!showCreate)} className={showCreate ? 'btn-secondary text-sm' : 'btn-primary text-sm'}>
          {showCreate ? <><X className="w-4 h-4" /> Cancel</> : <><Plus className="w-4 h-4" /> New Post</>}
        </button>
      </div>

      {/* Create Post Form */}
      {showCreate && (
        <div className="card p-6 mb-8" style={{ ...wobbly, animation: 'enter-up 0.3s ease' }}>
          <input value={title} onChange={e => setTitle(e.target.value)} maxLength={200}
            placeholder="Post title..." className="input-field mb-3" style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700 }} />

          <textarea value={content} onChange={e => setContent(e.target.value)} maxLength={5000}
            placeholder="What's on your mind?" className="input-field h-28 resize-y mb-3 py-3" />

          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-3)', marginRight: 4 }}>Tag:</span>
              {TAGS.filter(t => t.id !== 'all').map(t => (
                <button
                  key={t.id}
                  onClick={() => setPostTag(t.id)}
                  className={`badge ${postTag === t.id ? t.badge : ''}`}
                  style={{ cursor: 'pointer', background: postTag === t.id ? undefined : 'var(--bg-inset)', borderRadius: radius.wobblySm }}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <button onClick={handleCreatePost} disabled={isSubmitting} className="btn-primary text-sm disabled:opacity-50">
              {isSubmitting ? 'Posting...' : <><Send className="w-3.5 h-3.5" /> Post</>}
            </button>
          </div>
        </div>
      )}

      {/* Posts List */}
      <div className="space-y-3">
        {posts.length === 0 ? (
          <div className="card p-12 text-center" style={wobbly}>
            <div className="icon-circle w-14 h-14 mx-auto mb-4">
              <MessageSquare className="w-6 h-6" style={{ color: 'var(--text-3)' }} />
            </div>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--text-2)', marginBottom: 4 }}>No posts yet</p>
            <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-3)', fontSize: '0.95rem' }}>Be the first to start a discussion!</p>
          </div>
        ) : (
          posts.map(post => {
            const isExpanded = expandedPost === post._id;
            const isOwner = post.userId === userId;

            return (
              <div key={post._id} className="card overflow-hidden" style={wobbly}>
                {/* Post header */}
                <div className="p-5 cursor-pointer" onClick={() => setExpandedPost(isExpanded ? null : post._id)}>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-1)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        {post.title}
                        <span className={`badge ${getTagBadge(post.tag)} capitalize`} style={{ fontSize: '0.75rem' }}>
                          {post.tag}
                        </span>
                      </h3>
                      <div className="flex items-center gap-3 flex-wrap" style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-3)' }}>
                        <span className="flex items-center gap-1"><User className="w-3 h-3" /> {post.username}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {timeAgo(post.createdAt)}</span>
                        <span style={{ color: 'var(--medium)' }}>⏳ {timeRemaining(post.createdAt)}</span>
                        <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" /> {post.replies?.length || 0}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {isOwner && (
                        <button
                          onClick={(e) => { e.stopPropagation(); handleDelete(post._id); }}
                          className="p-1.5 transition-colors"
                          style={{ color: 'var(--text-4)', borderRadius: radius.wobblySm }}
                          onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-4)'}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {isExpanded ? <ChevronUp className="w-4 h-4" style={{ color: 'var(--text-3)' }} /> : <ChevronDown className="w-4 h-4" style={{ color: 'var(--text-3)' }} />}
                    </div>
                  </div>

                  {/* Preview - first 150 chars when collapsed */}
                  {!isExpanded && (
                    <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-3)', fontSize: '0.95rem' }} className="line-clamp-2">{post.content}</p>
                  )}
                </div>

                {/* Expanded view */}
                {isExpanded && (
                  <div style={{ animation: 'enter-up 0.2s ease' }}>
                    {/* Full content */}
                    <div className="px-5 pb-4">
                      <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-2)', fontSize: '0.95rem', whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{post.content}</p>
                    </div>

                    {/* Replies */}
                    <div style={{ borderTop: '2px dashed var(--border)', background: 'var(--bg-inset)' }}>
                      {post.replies && post.replies.length > 0 && (
                        <div className="px-5 py-3 space-y-2.5">
                          {post.replies.map((r, i) => (
                            <div key={i} className="flex gap-3 items-start">
                              <div className="icon-circle w-7 h-7 shrink-0 mt-0.5" style={{ borderRadius: radius.wobblySm }}>
                                <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-2)' }}>
                                  {r.username?.[0]?.toUpperCase() || '?'}
                                </span>
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-0.5">
                                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-1)' }}>{r.username}</span>
                                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.75rem', color: 'var(--text-4)' }}>{timeAgo(r.createdAt)}</span>
                                </div>
                                <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.95rem', color: 'var(--text-2)', whiteSpace: 'pre-wrap' }}>{r.content}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Reply input */}
                      <div className="px-5 py-3 flex gap-2" style={{ borderTop: '2px dashed var(--border)' }}>
                        <input
                          value={replyInputs[post._id] || ''}
                          onChange={e => setReplyInputs(prev => ({ ...prev, [post._id]: e.target.value }))}
                          onKeyDown={e => { if (e.key === 'Enter') handleReply(post._id); }}
                          placeholder="Write a reply..."
                          className="input-field flex-1"
                          style={{ fontSize: '0.95rem', minHeight: 'auto', padding: '8px 12px' }}
                        />
                        <button onClick={() => handleReply(post._id)} className="btn-secondary shrink-0" style={{ padding: '8px 16px', fontSize: '0.9rem', minHeight: 'auto' }}>
                          <Send className="w-3 h-3" /> Reply
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
