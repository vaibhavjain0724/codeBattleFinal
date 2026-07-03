import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame, Trophy, Calendar, Target, TrendingUp, CheckCircle } from 'lucide-react';
import api from '../api/axios';
import { radius } from '../design-tokens';

function HeatmapGrid({ solveHistory = [] }) {
  const today = new Date();
  const days = [];
  for (let i = 364; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    days.push({ date: dateStr, active: solveHistory.includes(dateStr), dayOfWeek: d.getDay() });
  }

  const weeks = [];
  let currentWeek = [];
  if (days.length > 0) {
    const firstDay = days[0].dayOfWeek;
    for (let i = 0; i < firstDay; i++) currentWeek.push(null);
  }
  days.forEach(day => {
    currentWeek.push(day);
    if (currentWeek.length === 7) { weeks.push(currentWeek); currentWeek = []; }
  });
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) currentWeek.push(null);
    weeks.push(currentWeek);
  }

  const monthLabels = [];
  let lastMonth = -1;
  weeks.forEach((week, wIdx) => {
    const firstReal = week.find(d => d);
    if (firstReal) {
      const m = new Date(firstReal.date).getMonth();
      if (m !== lastMonth) {
        monthLabels.push({ month: new Date(firstReal.date).toLocaleString('default', { month: 'short' }), idx: wIdx });
        lastMonth = m;
      }
    }
  });

  return (
    <div style={{ overflowX: 'auto' }}>
      {/* Month labels */}
      <div style={{ display: 'flex', marginBottom: 4, marginLeft: 32, position: 'relative', height: 16 }}>
        {monthLabels.map((ml, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: ml.idx * 14,
              fontFamily: 'var(--font-ui)', fontSize: '0.75rem', color: 'var(--text-4)',
            }}
          >
            {ml.month}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 0 }}>
        {/* Day labels */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, marginRight: 6 }}>
          {['', 'M', '', 'W', '', 'F', ''].map((label, i) => (
            <div key={i} style={{ width: 20, height: 12, fontFamily: 'var(--font-ui)', fontSize: '0.7rem', color: 'var(--text-4)', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 4 }}>
              {label}
            </div>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: 'flex', gap: 2 }}>
          {weeks.map((week, wIdx) => (
            <div key={wIdx} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {week.map((day, dIdx) => (
                <div
                  key={dIdx}
                  style={{
                    width: 12, height: 12,
                    borderRadius: radius.wobblySm,
                    background: !day ? 'transparent' : day.active ? 'var(--secondary)' : 'var(--bg-inset)',
                    border: !day ? 'none' : `1px solid ${day.active ? 'var(--secondary)' : 'var(--border)'}`,
                    transition: 'background 0.15s',
                    cursor: day ? 'default' : 'default',
                  }}
                  title={day ? `${day.date}${day.active ? ' — solved' : ''}` : ''}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, marginLeft: 32, fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-4)' }}>
        <span>Less</span>
        {['var(--bg-inset)', 'rgba(45, 93, 161, 0.3)', 'rgba(45, 93, 161, 0.6)', 'var(--secondary)'].map((bg, i) => (
          <div key={i} style={{ width: 12, height: 12, borderRadius: radius.wobblySm, background: bg, border: '1px solid var(--border)' }} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}

export default function Streaks() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [streakData, setStreakData] = useState(null);

  const wobbly = { borderRadius: radius.wobblyMd };
  const wobblySm = { borderRadius: radius.wobblySm };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { navigate('/login'); return; }
    const fetchStreak = async () => {
      try {
        const res = await api.get('/api/users/streak');
        setStreakData(res.data);
      } catch (err) {
        console.error('Failed to fetch streak data', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStreak();
  }, [navigate]);

  if (isLoading) {
    return (
      <div style={{ display: 'flex', height: 'calc(100vh - 3.5rem)', alignItems: 'center', justifyContent: 'center' }}>
        <div className="sketch-spinner" />
      </div>
    );
  }

  const { currentStreak = 0, maxStreak = 0, solveHistory = [], totalSolved = 0 } = streakData || {};
  const activeDays = solveHistory.length;
  const today = new Date().toISOString().split('T')[0];
  const solvedToday = solveHistory.includes(today);

  const statCards = [
    { label: 'Current Streak', val: currentStreak, unit: 'days', icon: Flame, color: 'var(--accent)' },
    { label: 'Best Streak', val: maxStreak, unit: 'days', icon: Trophy, color: 'var(--medium)' },
    { label: 'Total Solved', val: totalSolved, unit: 'problems', icon: Target, color: 'var(--secondary)' },
    { label: 'Active Days', val: activeDays, unit: 'days', icon: Calendar, color: 'var(--secondary)' },
  ];

  return (
    <div className="page-wrap-narrow page-enter">
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div className="section-label" style={{ margin: '0 auto 1rem' }}>
          <Flame style={{ width: 14, height: 14 }} /> Consistency
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 4rem)', fontWeight: 700, lineHeight: 1.1, color: 'var(--text-1)', marginBottom: '1rem' }}>
          Your <span style={{ color: 'var(--accent)' }}>Streak</span>
        </h1>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: '1.1rem', color: 'var(--text-3)', maxWidth: 400, margin: '0 auto', lineHeight: 1.6 }}>
          Consistency beats talent. Track your daily solving habit.
        </p>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem', marginBottom: '0.75rem' }}>
        {statCards.map((s, i) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="card"
              style={{
                ...wobblySm,
                padding: '1.5rem 1rem',
                textAlign: 'center',
                animation: 'enter-up 0.5s ease forwards',
                animationDelay: `${i * 0.08}s`,
                opacity: 0,
              }}
            >
              <div className="icon-circle" style={{ width: 36, height: 36, margin: '0 auto 0.75rem', borderColor: s.color, ...wobblySm }}>
                <Icon style={{ width: 16, height: 16, color: s.color }} />
              </div>
              <div className="stat-num" style={{ fontSize: '2.2rem', color: s.color }}>{s.val}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-3)', marginTop: '0.35rem' }}>{s.label}</div>
            </div>
          );
        })}
      </div>

      {/* Today status */}
      <div
        className="card"
        style={{
          ...wobbly,
          padding: '1.5rem',
          borderColor: solvedToday ? 'var(--secondary)' : 'var(--accent)',
          background: solvedToday ? 'rgba(45, 93, 161, 0.06)' : 'rgba(255, 77, 77, 0.06)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginTop: '0.75rem', marginBottom: '0.75rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="icon-circle" style={{ width: 44, height: 44, ...wobblySm, borderColor: solvedToday ? 'var(--secondary)' : 'var(--accent)' }}>
            {solvedToday
              ? <CheckCircle style={{ width: 20, height: 20, color: 'var(--secondary)' }} />
              : <Flame style={{ width: 20, height: 20, color: 'var(--accent)' }} />}
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--text-1)', marginBottom: '0.2rem' }}>
              {solvedToday ? "You've solved a problem today! 🎉" : "Solve a problem to keep your streak alive!"}
            </div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.9rem', color: 'var(--text-3)' }}>
              {solvedToday
                ? `${currentStreak}-day streak is safe`
                : currentStreak > 0
                  ? `Don't break your ${currentStreak}-day streak!`
                  : 'Start a new streak today'}
            </div>
          </div>
        </div>
        <span className={`badge ${solvedToday ? 'badge-neon' : 'badge-hot'}`} style={{ fontSize: '0.85rem' }}>
          {solvedToday ? 'Done ✓' : 'Pending'}
        </span>
      </div>

      {/* Heatmap */}
      <div className="card" style={{ ...wobbly, padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: '2px dashed var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <TrendingUp style={{ width: 16, height: 16, color: 'var(--secondary)' }} />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)' }}>Activity Heatmap</span>
          </div>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-4)' }}>Last 365 days</span>
        </div>
        <HeatmapGrid solveHistory={solveHistory} />
      </div>
    </div>
  );
}
