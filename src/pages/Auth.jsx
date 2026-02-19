import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Icons } from '../components/Icons';

const LANGS = [
    { code: 'en', label: 'English', script: 'English', flag: '🇬🇧' },
    { code: 'hi', label: 'हिन्दी', script: 'Hindi', flag: '🇮🇳' },
    { code: 'ta', label: 'தமிழ்', script: 'Tamil', flag: '🇮🇳' },
    { code: 'te', label: 'తెలుగు', script: 'Telugu', flag: '🇮🇳' },
];

const WARDS = Array.from({ length: 10 }, (_, i) => `Ward ${i + 1}`);

/* ── Tiny spinner ── */
function Spinner() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"
            style={{ animation: 'spin 0.7s linear infinite' }}>
            <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
            <circle cx="12" cy="12" r="10" strokeOpacity=".25" />
            <path d="M22 12a10 10 0 00-10-10" />
        </svg>
    );
}

export default function Auth() {
    const { loginCitizen, loginSarpanch, loading } = useAuth();
    const navigate = useNavigate();

    // Screen state
    const [screen, setScreen] = useState('LANG');   // LANG | PHONE | OTP | REGISTER | SARPANCH | SARPANCH_OTP
    const [lang, setLang] = useState('en');
    const [mode, setMode] = useState('login');   // login | register  (for PHONE screen)

    // Form values
    const [mobile, setMobile] = useState('');
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [gpCode, setGpCode] = useState('');
    const [form, setForm] = useState({ name: '', rationCard: '', ward: 'Ward 1' });
    const [error, setError] = useState('');

    const otpRefs = useRef([]);

    /* ──────────────────
       OTP helpers
    ────────────────── */
    const handleOtpChange = (val, idx) => {
        if (!/^\d*$/.test(val)) return;
        const next = [...otp];
        next[idx] = val.slice(-1);
        setOtp(next);
        if (val && idx < 5) otpRefs.current[idx + 1]?.focus();
    };

    const handleOtpKey = (e, idx) => {
        if (e.key === 'Backspace' && !otp[idx] && idx > 0) otpRefs.current[idx - 1]?.focus();
    };

    /* ──────────────────
       Actions
    ────────────────── */
    const sendOtp = (e) => {
        e.preventDefault();
        if (mobile.length !== 10) { setError('Enter valid 10-digit mobile number'); return; }
        setError('');
        setScreen(screen === 'SARPANCH' ? 'SARPANCH_OTP' : 'OTP');
    };

    const verifyOtp = async (e) => {
        e.preventDefault();
        const code = otp.join('');
        if (code.length !== 6) { setError('Enter 6-digit OTP'); return; }
        setError('');
        // Mock: any OTP verifies
        if (screen === 'SARPANCH_OTP') {
            await loginSarpanch(gpCode, mobile);
            navigate('/sarpanch');
        } else if (mode === 'register') {
            setScreen('REGISTER');
        } else {
            await loginCitizen(mobile);
            navigate('/app');
        }
    };

    const submitRegister = async (e) => {
        e.preventDefault();
        if (!form.name.trim()) { setError('Name is required'); return; }
        if (!/^[A-Z]{2}-\d{4}-\d{9}$/.test(form.rationCard.toUpperCase())) {
            setError('Ration card format: XX-0000-000000000');
            return;
        }
        setError('');
        await loginCitizen(mobile, { ...form, lang });
        navigate('/app');
    };

    /* ──────────────────
       S1 — Language Select
    ────────────────── */
    if (screen === 'LANG') return (
        <div style={{
            minHeight: '100dvh', background: 'var(--navy)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            padding: '32px 24px'
        }}>
            {/* Logo */}
            <div style={{ marginBottom: 40, textAlign: 'center' }} className="animate-in">
                <div style={{
                    width: 80, height: 80, borderRadius: 20,
                    background: 'var(--emerald)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 40, margin: '0 auto 16px',
                    boxShadow: '0 4px 0 0 var(--emerald-dark)',
                }}>🏛️</div>
                <h1 style={{ color: 'white', fontSize: 32, fontWeight: 800, margin: 0 }}>GramDrishti</h1>
                <p style={{ color: 'rgba(255,255,255,.5)', fontSize: 14, marginTop: 6, fontWeight: 500 }}>
                    Panchayat Governance Intelligence
                </p>
            </div>

            <p style={{ color: 'rgba(255,255,255,.7)', fontSize: 14, marginBottom: 20, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase' }}
                className="animate-in animate-in-1">
                Select Language
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, width: '100%', maxWidth: 340 }}>
                {LANGS.map((l, i) => (
                    <button
                        key={l.code}
                        onClick={() => { setLang(l.code); setScreen('PHONE'); }}
                        className={`animate-in animate-in-${i + 1}`}
                        style={{
                            background: 'rgba(255,255,255,.08)',
                            border: '2px solid rgba(255,255,255,.12)',
                            borderRadius: 14,
                            padding: '20px 12px',
                            color: 'white',
                            cursor: 'pointer',
                            transition: 'background .15s, border-color .15s, transform .1s',
                            minHeight: 80,
                        }}
                        onMouseOver={e => { e.currentTarget.style.background = 'rgba(255,255,255,.14)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.3)'; }}
                        onMouseOut={e => { e.currentTarget.style.background = 'rgba(255,255,255,.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.12)'; }}
                    >
                        <div style={{ fontSize: 26, marginBottom: 6 }}>{l.flag}</div>
                        <div style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.1 }}>{l.label}</div>
                        <div style={{ fontSize: 12, opacity: .55, marginTop: 2 }}>{l.script}</div>
                    </button>
                ))}
            </div>
        </div>
    );

    /* ──────────────────
       S3 — Sarpanch Entry
    ────────────────── */
    if (screen === 'SARPANCH') return (
        <AuthShell onBack={() => setScreen('PHONE')} title="Official Login" subtitle="Sarpanch / Block Officer">
            <form onSubmit={sendOtp} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="form-group">
                    <label className="form-label">GP Code</label>
                    <input className="form-input" placeholder="e.g. MH-CHN-NDP-001"
                        value={gpCode} onChange={e => { setGpCode(e.target.value.toUpperCase()); setError(''); }}
                        autoFocus style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, letterSpacing: '.06em' }} />
                </div>
                <div className="form-group">
                    <label className="form-label">Registered Mobile</label>
                    <div style={{ display: 'flex', gap: 8 }}>
                        <span style={{ display: 'flex', alignItems: 'center', padding: '0 14px', background: 'var(--bg)', border: '2px solid var(--border)', borderRadius: 'var(--r-btn)', fontWeight: 700, color: 'var(--text-muted)', fontSize: 15, whiteSpace: 'nowrap' }}>+91</span>
                        <input className="form-input" type="tel" inputMode="numeric" placeholder="10-digit number"
                            maxLength={10} value={mobile} onChange={e => { setMobile(e.target.value.replace(/\D/g, '')); setError(''); }}
                            style={{ flex: 1 }} />
                    </div>
                </div>
                {error && <p className="error-text">{error}</p>}
                <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 8 }}
                    disabled={loading}>{loading ? <Spinner /> : 'Send OTP →'}</button>
                <button type="button" className="btn btn-ghost btn-block" onClick={() => setScreen('PHONE')}
                    style={{ marginTop: 0, minHeight: 48 }}>← Back to Citizen Login</button>
            </form>
        </AuthShell>
    );

    /* ──────────────────
       S2 — Phone Input
    ────────────────── */
    if (screen === 'PHONE') return (
        <AuthShell onBack={() => setScreen('LANG')} title="Welcome" subtitle={`${LANGS.find(l => l.code === lang)?.label} · Change?`}
            onSubtitleClick={() => setScreen('LANG')}>
            {/* Toggle */}
            <div style={{ display: 'flex', background: 'var(--bg)', borderRadius: 10, padding: 4, marginBottom: 24 }}>
                {['login', 'register'].map(m => (
                    <button key={m} type="button" onClick={() => setMode(m)}
                        style={{
                            flex: 1, padding: '10px 0', borderRadius: 8, border: 'none', cursor: 'pointer',
                            background: mode === m ? 'white' : 'transparent',
                            color: mode === m ? 'var(--navy)' : 'var(--text-muted)',
                            fontWeight: 700, fontSize: 14, letterSpacing: '.03em',
                            boxShadow: mode === m ? 'var(--shadow-card)' : 'none',
                            transition: 'all .15s',
                        }}>
                        {m === 'login' ? '🔑 Login' : '📝 Register'}
                    </button>
                ))}
            </div>

            <form onSubmit={sendOtp} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="form-group">
                    <label className="form-label">Mobile Number</label>
                    <div style={{ display: 'flex', gap: 8 }}>
                        <span style={{ display: 'flex', alignItems: 'center', padding: '0 14px', background: 'var(--bg)', border: '2px solid var(--border)', borderRadius: 'var(--r-btn)', fontWeight: 700, color: 'var(--text-muted)', fontSize: 15, whiteSpace: 'nowrap' }}>+91</span>
                        <input className="form-input" type="tel" inputMode="numeric" placeholder="10-digit number"
                            maxLength={10} value={mobile} onChange={e => { setMobile(e.target.value.replace(/\D/g, '')); setError(''); }}
                            autoFocus style={{ flex: 1 }} />
                    </div>
                </div>
                {error && <p className="error-text">{error}</p>}
                <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                    {loading ? <Spinner /> : 'Send OTP →'}
                </button>
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
                    Are you a Sarpanch or official?{' '}
                    <button type="button" onClick={() => { setScreen('SARPANCH'); setError(''); }}
                        style={{ background: 'none', border: 'none', color: 'var(--navy)', fontWeight: 700, cursor: 'pointer', fontSize: 13, textDecoration: 'underline' }}>
                        Official Login →
                    </button>
                </div>
            </form>
        </AuthShell>
    );

    /* ──────────────────
       OTP Verify
    ────────────────── */
    if (screen === 'OTP' || screen === 'SARPANCH_OTP') return (
        <AuthShell onBack={() => setScreen(screen === 'SARPANCH_OTP' ? 'SARPANCH' : 'PHONE')}
            title="Verify OTP" subtitle={`Code sent to +91 ${mobile}`}>
            <form onSubmit={verifyOtp} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {/* 6-box OTP */}
                <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                    {otp.map((d, i) => (
                        <input
                            key={i}
                            ref={el => otpRefs.current[i] = el}
                            className="otp-box"
                            type="tel"
                            inputMode="numeric"
                            maxLength={1}
                            value={d}
                            onChange={e => handleOtpChange(e.target.value, i)}
                            onKeyDown={e => handleOtpKey(e, i)}
                            autoFocus={i === 0}
                        />
                    ))}
                </div>
                <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--text-muted)' }}>
                    {/* Mock hint */}
                    Use any 6 digits (mock)
                </p>
                {error && <p className="error-text" style={{ textAlign: 'center' }}>{error}</p>}
                <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                    {loading ? <Spinner /> : 'Verify & Continue →'}
                </button>
                <div style={{ textAlign: 'center' }}>
                    <button type="button" onClick={() => setScreen(screen === 'SARPANCH_OTP' ? 'SARPANCH' : 'PHONE')}
                        style={{ background: 'none', border: 'none', color: 'var(--navy)', fontWeight: 600, cursor: 'pointer', fontSize: 13, textDecoration: 'underline' }}>
                        Resend OTP
                    </button>
                </div>
            </form>
        </AuthShell>
    );

    /* ──────────────────
       Register Form
    ────────────────── */
    if (screen === 'REGISTER') return (
        <AuthShell onBack={() => setScreen('OTP')} title="Create Account" subtitle="New to your GP? Register once">
            <form onSubmit={submitRegister} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input className="form-input" placeholder="As on Ration Card"
                        value={form.name} onChange={e => { setForm(p => ({ ...p, name: e.target.value })); setError(''); }} autoFocus />
                </div>
                <div className="form-group">
                    <label className="form-label">Ration Card Number</label>
                    <input className="form-input" placeholder="XX-0000-000000000" maxLength={18}
                        value={form.rationCard}
                        onChange={e => setForm(p => ({ ...p, rationCard: e.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, '') }))}
                        style={{ fontFamily: 'var(--font-mono)', letterSpacing: '.08em' }} />
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Format: XX-XXXX-XXXXXXXXX</span>
                </div>
                <div className="form-group">
                    <label className="form-label">Ward</label>
                    <select className="form-input" value={form.ward} onChange={e => setForm(p => ({ ...p, ward: e.target.value }))}>
                        {WARDS.map(w => <option key={w} value={w}>{w}</option>)}
                    </select>
                </div>
                {error && <p className="error-text">{error}</p>}
                <button type="submit" className="btn btn-emerald btn-block" style={{ marginTop: 8 }} disabled={loading}>
                    {loading ? <Spinner /> : 'Register & Enter →'}
                </button>
            </form>
        </AuthShell>
    );

    return null;
}

/* ── Shared Auth Shell ── */
function AuthShell({ children, onBack, title, subtitle, onSubtitleClick }) {
    return (
        <div style={{
            minHeight: '100dvh', background: 'var(--bg)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            padding: '24px 20px',
        }}>
            <div style={{ width: '100%', maxWidth: 400 }}>
                {/* Header */}
                <div style={{ marginBottom: 32, textAlign: 'center' }} className="animate-in">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 8 }}>
                        {onBack && (
                            <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 4, borderRadius: 6, minWidth: 32, minHeight: 32, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Icons.ArrowLeft size={20} />
                            </button>
                        )}
                        <div style={{ width: 48, height: 48, background: 'var(--navy)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>🏛️</div>
                    </div>
                    <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--navy)', margin: 0 }}>{title}</h1>
                    {subtitle && (
                        <p
                            style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4, cursor: onSubtitleClick ? 'pointer' : 'default', textDecoration: onSubtitleClick ? 'underline' : 'none' }}
                            onClick={onSubtitleClick}
                        >{subtitle}</p>
                    )}
                </div>

                {/* Card */}
                <div className="card animate-in animate-in-1" style={{ padding: '28px 24px' }}>
                    {children}
                </div>
            </div>
        </div>
    );
}
