import './landing.css';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Zap, Trophy, ArrowRight,
    Terminal, GitBranch, Cpu, Shield, ChevronRight, Swords
} from 'lucide-react';

function useInView(threshold = 0.15) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const obs = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) setVisible(true); },
            { threshold }
        );
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, [threshold]);
    return [ref, visible];
}

function Typewriter({ strings, speed = 70, pause = 1600 }) {
    const [display, setDisplay] = useState('');
    const [strIdx, setStrIdx] = useState(0);
    const [charIdx, setCharIdx] = useState(0);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const current = strings[strIdx];
        const timeout = setTimeout(() => {
            if (!deleting) {
                setDisplay(current.slice(0, charIdx + 1));
                if (charIdx + 1 === current.length) {
                    setTimeout(() => setDeleting(true), pause);
                } else {
                    setCharIdx(c => c + 1);
                }
            } else {
                setDisplay(current.slice(0, charIdx - 1));
                if (charIdx - 1 === 0) {
                    setDeleting(false);
                    setStrIdx(i => (i + 1) % strings.length);
                    setCharIdx(0);
                } else {
                    setCharIdx(c => c - 1);
                }
            }
        }, deleting ? speed / 2 : speed);
        return () => clearTimeout(timeout);
    }, [charIdx, deleting, strIdx, strings, speed, pause]);

    return (
        <span>
            {display}
            <span className="landing-cursor" />
        </span>
    );
}

const CODE_LINES = [
    { indent: 0, text: 'function twoSum(nums, target) {', color: 'var(--secondary)' },
    { indent: 1, text: 'const map = new Map();', color: '#7b5ea7' },
    { indent: 1, text: 'for (let i = 0; i < nums.length; i++) {', color: 'var(--secondary)' },
    { indent: 2, text: 'const complement = target - nums[i];', color: 'var(--easy)' },
    { indent: 2, text: 'if (map.has(complement)) {', color: 'var(--secondary)' },
    { indent: 3, text: 'return [map.get(complement), i];', color: 'var(--accent)' },
    { indent: 2, text: '}', color: 'var(--secondary)' },
    { indent: 2, text: 'map.set(nums[i], i);', color: 'var(--medium)' },
    { indent: 1, text: '}', color: 'var(--secondary)' },
    { indent: 0, text: '}', color: 'var(--secondary)' },
];

function CodeWindow() {
    const [visibleLines, setVisibleLines] = useState(0);
    useEffect(() => {
        if (visibleLines >= CODE_LINES.length) return;
        const t = setTimeout(() => setVisibleLines(v => v + 1), 130);
        return () => clearTimeout(t);
    }, [visibleLines]);

    return (
        <div className="landing-code-window">
            <div className="landing-code-titlebar">
                <span className="landing-dot red" />
                <span className="landing-dot yellow" />
                <span className="landing-dot green" />
                <span className="landing-code-filename">solution.js — CodeBattle</span>
                <span className="landing-badge-accepted">✓ Accepted</span>
            </div>
            <div className="landing-code-body">
                {CODE_LINES.slice(0, visibleLines).map((line, i) => (
                    <div key={i} className="landing-code-line">
                        <span className="landing-line-num">{i + 1}</span>
                        <span style={{ paddingLeft: `${line.indent * 18}px`, color: line.color, fontFamily: 'var(--font-mono)' }}>
                            {line.text}
                        </span>
                    </div>
                ))}
                {visibleLines < CODE_LINES.length && (
                    <div className="landing-code-line">
                        <span className="landing-line-num">{visibleLines + 1}</span>
                        <span style={{ paddingLeft: `${CODE_LINES[visibleLines]?.indent * 18}px` }}>
                            <span className="landing-cursor" />
                        </span>
                    </div>
                )}
            </div>
            <div className="landing-code-footer">
                <span>Runtime: <b style={{ color: 'var(--secondary)' }}>52ms</b></span>
                <span>Memory: <b style={{ color: 'var(--secondary)' }}>42.1 MB</b></span>
                <span>Beats: <b style={{ color: 'var(--accent)' }}>97.8%</b></span>
            </div>
        </div>
    );
}

const FEATURES = [
    {
        icon: <Zap size={20} strokeWidth={2.5} />,
        color: 'var(--accent)',
        title: 'Real-time Battles',
        desc: 'Compete head-to-head against coders worldwide. First to solve wins.',
        postit: true,
    },
    {
        icon: <Terminal size={20} strokeWidth={2.5} />,
        color: 'var(--secondary)',
        title: 'In-Browser IDE',
        desc: 'Monaco-powered editor with syntax highlighting and instant feedback.',
    },
    {
        icon: <Trophy size={20} strokeWidth={2.5} />,
        color: 'var(--medium)',
        title: 'ELO Leaderboard',
        desc: 'Earn ELO rating after every battle. Climb the global rankings.',
        postit: true,
    },
    {
        icon: <GitBranch size={20} strokeWidth={2.5} />,
        color: 'var(--secondary)',
        title: 'Multi-language',
        desc: 'JavaScript, Python, C++, Java, Go — your language, your rules.',
    },
    {
        icon: <Cpu size={20} strokeWidth={2.5} />,
        color: 'var(--secondary)',
        title: 'Smart Problem Sets',
        desc: 'Curated problems from easy to hard. Track progress across every topic.',
        postit: true,
    },
    {
        icon: <Shield size={20} strokeWidth={2.5} />,
        color: 'var(--accent)',
        title: 'Fair Play Engine',
        desc: 'Sandboxed execution, plagiarism detection, and anti-cheat built in.',
    },
];

export default function Landing() {
    const [featRef, featVisible] = useInView();

    return (
        <div className="landing-root">
            <section className="landing-hero">
                <div className="landing-hero-content">
                    <div className="landing-section-label">Competitive Coding</div>
                    <h1 className="landing-h1">
                        <span style={{ display: 'block' }}>Code.</span>
                        <span style={{ display: 'block', color: 'var(--accent)' }}>Battle.</span>
                        <span style={{ display: 'block', color: 'var(--text-3)', fontSize: '0.65em' }}>
                            <Typewriter strings={['Dominate!', 'Conquer!', 'Win!', 'Evolve!']} />
                            <span className="exclaim">!</span>
                        </span>
                    </h1>

                    <p className="landing-hero-sub">
                        Challenge developers worldwide in real-time coding duels.
                        Sharpen your skills, climb the leaderboard, and prove you're the best.
                    </p>

                    <div className="landing-hero-actions">
                        <svg className="landing-cta-arrow hide-mobile" width="70" height="40" viewBox="0 0 70 40" fill="none">
                            <path d="M5 20 Q35 5 65 20" stroke="#2d2d2d" strokeWidth="2" strokeDasharray="4 4" fill="none" />
                            <path d="M58 14 L65 20 L58 26" stroke="#2d2d2d" strokeWidth="2" fill="none" />
                        </svg>
                        <Link to="/signup" className="landing-btn-primary">
                            Start Battling <ArrowRight size={18} strokeWidth={2.5} />
                        </Link>
                        <Link to="/practice" className="landing-btn-ghost">
                            Browse Problems <ChevronRight size={18} strokeWidth={2.5} />
                        </Link>
                    </div>
                </div>

                <div className="landing-hero-visual">
                    <div className="landing-deco-circle" />
                    <CodeWindow />
                    <div className="landing-float-badge badge-top hide-mobile">
                        <Zap size={14} strokeWidth={2.5} style={{ color: 'var(--accent)' }} />
                        Live Battle
                    </div>
                    <div className="landing-float-badge badge-bottom hide-mobile">
                        <Trophy size={14} strokeWidth={2.5} style={{ color: 'var(--medium)' }} />
                        +24 ELO
                    </div>
                </div>
            </section>

            <section className="landing-section" ref={featRef}>
                <div className="landing-section-label">What you get</div>
                <h2 className="landing-h2">
                    Everything you need to&nbsp;
                    <span className="landing-gradient-text">level up</span>
                </h2>
                <p className="landing-section-sub">
                    Built for competitive programmers who refuse to settle for average.
                </p>
                <div className="landing-features-grid">
                    {FEATURES.map((f, i) => (
                        <div
                            key={f.title}
                            className={`landing-feature-card ${featVisible ? 'visible' : ''} ${f.postit ? 'postit' : ''}`}
                            style={{ transitionDelay: `${i * 0.07}s`, animationDelay: `${i * 0.07}s` }}
                        >
                            <div className="landing-feature-icon" style={{ color: f.color }}>
                                {f.icon}
                            </div>
                            <h3 className="landing-feature-title">{f.title}</h3>
                            <p className="landing-feature-desc">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="landing-cta">
                <Swords size={44} strokeWidth={2.5} className="landing-cta-icon" />
                <h2 className="landing-h2" style={{ marginTop: '1rem' }}>
                    Ready to start&nbsp;
                    <span className="landing-gradient-text">battling?</span>
                </h2>
                <p className="landing-section-sub">
                    Create your account and jump into your first coding battle.
                </p>
                <div className="landing-hero-actions" style={{ marginTop: '2rem', justifyContent: 'center' }}>
                    <Link to="/signup" className="landing-btn-primary landing-btn-lg">
                        Create Account <ArrowRight size={18} strokeWidth={2.5} />
                    </Link>
                    <Link to="/login" className="landing-btn-ghost landing-btn-lg">
                        Sign In
                    </Link>
                </div>
            </section>

            <footer className="landing-footer">
                <div className="landing-footer-brand">
                    <Swords size={18} strokeWidth={2.5} style={{ color: 'var(--accent)' }} />
                    <span>Code<span style={{ color: 'var(--accent)' }}>Battle</span></span>
                </div>
                <p className="landing-footer-copy">© 2026 CodeBattle. All rights reserved.</p>
            </footer>
        </div>
    );
}
