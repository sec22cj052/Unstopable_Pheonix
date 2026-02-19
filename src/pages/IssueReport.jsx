import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icons } from '../components/Icons';

/* ── Issue type config ── */
const ISSUE_TYPES = [
    { id: 'water', label: 'Water', Icon: Icons.Water, color: '#0369A1', bg: '#0EA5E9', cardBg: '#E0F2FE' },
    { id: 'road', label: 'Road', Icon: Icons.Road, color: '#78350F', bg: '#92400E', cardBg: '#FEF3C7' },
    { id: 'electric', label: 'Electric', Icon: Icons.Electric, color: '#713F12', bg: '#CA8A04', cardBg: '#FEF9C3' },
    { id: 'waste', label: 'Waste', Icon: Icons.Waste, color: '#14532D', bg: '#16A34A', cardBg: '#DCFCE7' },
    { id: 'school', label: 'School', Icon: Icons.School, color: '#7C3AED', bg: '#8B5CF6', cardBg: '#EDE9FE' },
    { id: 'other', label: 'Other', Icon: Icons.Other, color: '#1D4ED8', bg: '#3B82F6', cardBg: '#DBEAFE' },
];

function Spinner() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"
            style={{ animation: 'spin .7s linear infinite' }}>
            <style>{`@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}`}</style>
            <circle cx="12" cy="12" r="10" strokeOpacity=".25" />
            <path d="M22 12a10 10 0 00-10-10" />
        </svg>
    );
}

export default function IssueReport() {
    const navigate = useNavigate();
    const [step, setStep] = useState('TYPE');    // TYPE | FORM | SENDING | SUCCESS
    const [selected, setSelected] = useState(null);
    const [floodIdx, setFloodIdx] = useState(null);     // card being tapped
    const [gps, setGps] = useState('Fetching GPS…');
    const [image, setImage] = useState(null);
    const [desc, setDesc] = useState('');
    const [recording, setRecording] = useState(false);
    const [ticketId, setTicketId] = useState('');
    const fileRef = useRef();

    /* GPS on form open */
    useEffect(() => {
        if (step !== 'FORM') return;
        if (!navigator.geolocation) { setGps('GPS unavailable'); return; }
        navigator.geolocation.getCurrentPosition(
            pos => setGps(`${pos.coords.latitude.toFixed(4)}°N, ${pos.coords.longitude.toFixed(4)}°E  ±${Math.round(pos.coords.accuracy)}m`),
            () => setGps('19.0760°N, 72.8777°E  ±5m (mock)')
        );
    }, [step]);

    const selectType = (type, idx) => {
        setFloodIdx(idx);
        setTimeout(() => { setSelected(type); setStep('FORM'); setFloodIdx(null); }, 260);
    };

    const handleCapture = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => setImage(reader.result);
        reader.readAsDataURL(file);
    };

    const submit = (e) => {
        e.preventDefault();
        setStep('SENDING');
        const id = `GD-${String(Math.floor(Math.random() * 9000) + 1000)}`;
        setTimeout(() => { setTicketId(id); setStep('SUCCESS'); }, 1400);
    };

    /* ── S5: Type Selector ── */
    if (step === 'TYPE') return (
        <div style={{ padding: '20px 16px', paddingBottom: 80 }}>
            <button onClick={() => navigate(-1)}
                style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: 'var(--navy)', fontWeight: 700, fontSize: 15, cursor: 'pointer', marginBottom: 20, padding: 0 }}>
                <Icons.ArrowLeft size={20} /> Back
            </button>

            <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--navy)', marginBottom: 4 }}>Report an Issue</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 24 }}>What type of problem do you see?</p>

            <div className="issue-type-grid">
                {ISSUE_TYPES.map((t, i) => {
                    const isFlooded = floodIdx === i;
                    return (
                        <button
                            key={t.id}
                            className={`issue-type-card animate-in animate-in-${i + 1} ${isFlooded ? 'selected' : ''}`}
                            style={{
                                background: isFlooded ? t.bg : 'white',
                                borderColor: isFlooded ? t.bg : 'var(--border)',
                                boxShadow: isFlooded ? `0 4px 0 0 ${t.color}` : 'var(--shadow-card)',
                            }}
                            onClick={() => selectType(t, i)}
                        >
                            <div className="icon-wrap" style={{ background: isFlooded ? 'rgba(255,255,255,.2)' : t.cardBg }}>
                                <t.Icon size={36} color={isFlooded ? 'white' : t.bg} strokeWidth={1.8} />
                            </div>
                            <span className="card-type-label" style={{ color: isFlooded ? 'white' : 'var(--navy)' }}>{t.label}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );

    /* ── S6: Form ── */
    if (step === 'FORM') return (
        <div style={{ padding: '20px 16px', paddingBottom: 80 }}>
            <button onClick={() => setStep('TYPE')}
                style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: 'var(--navy)', fontWeight: 700, fontSize: 15, cursor: 'pointer', marginBottom: 20, padding: 0 }}>
                <Icons.ArrowLeft size={20} /> {selected?.label} Issue
            </button>

            {/* Issue type badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: selected?.cardBg, border: `1.5px solid ${selected?.bg}22`, borderRadius: 8, padding: '6px 14px', marginBottom: 20 }}>
                <selected.Icon size={18} color={selected?.bg} />
                <span style={{ fontWeight: 700, fontSize: 14, color: selected?.color }}>{selected?.label}</span>
            </div>

            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {/* Camera viewport */}
                <div className="camera-viewport" onClick={() => !image && fileRef.current?.click()} style={{ cursor: image ? 'default' : 'pointer' }}>
                    {image ? (
                        <>
                            <img src={image} alt="Captured" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <button type="button"
                                onClick={e => { e.stopPropagation(); setImage(null); }}
                                style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(0,0,0,.6)', border: 'none', borderRadius: '50%', width: 36, height: 36, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', backdropFilter: 'blur(4px)' }}>
                                <Icons.Close size={18} />
                            </button>
                        </>
                    ) : (
                        <div className="camera-hint">
                            <Icons.Camera size={48} strokeWidth={1.5} />
                            <span>Tap to capture photo</span>
                            <span style={{ fontSize: 12 }}>Photo is required</span>
                        </div>
                    )}
                    <input ref={fileRef} type="file" accept="image/*" capture="environment"
                        onChange={handleCapture} style={{ display: 'none' }} />
                </div>

                {/* GPS Pill */}
                <div style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    background: 'var(--warning-bg)', border: '1.5px solid var(--warning)',
                    borderRadius: 'var(--r-btn)', padding: '12px 16px',
                }}>
                    <Icons.Location size={18} color="var(--warning)" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: 13, fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--navy)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {gps}
                    </span>
                    <Icons.Refresh size={14} color="var(--text-muted)" />
                </div>

                {/* Description + Voice */}
                <div style={{ display: 'flex', gap: 10 }}>
                    <input
                        className="form-input"
                        placeholder="Optional: describe the issue…"
                        value={desc}
                        onChange={e => setDesc(e.target.value)}
                        style={{ flex: 1 }}
                    />
                    <button type="button"
                        onClick={() => setRecording(r => !r)}
                        style={{
                            width: 56, height: 56, flexShrink: 0, borderRadius: 'var(--r-btn)',
                            border: `2px solid ${recording ? 'var(--danger)' : 'var(--border)'}`,
                            background: recording ? 'var(--danger-bg)' : 'white',
                            color: recording ? 'var(--danger)' : 'var(--text-muted)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                            animation: recording ? 'pulse-ring 1.5s infinite' : 'none',
                        }}>
                        {recording ? <Icons.MicOff size={22} /> : <Icons.Mic size={22} />}
                    </button>
                </div>
                {recording && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--danger)', fontSize: 13, fontWeight: 600 }}>
                        <span style={{ width: 8, height: 8, background: 'var(--danger)', borderRadius: '50%', animation: 'pulse-ring .8s infinite' }}></span>
                        Recording… tap mic to stop
                    </div>
                )}

                <button type="submit" className="btn btn-primary btn-block" disabled={!image}
                    style={{ marginTop: 8, boxShadow: image ? 'var(--shadow-hard)' : 'none' }}>
                    📤  SEND REPORT
                </button>
                {!image && <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--danger)', fontWeight: 600 }}>Add a photo to continue</p>}
            </form>
        </div>
    );

    /* ── Sending ── */
    if (step === 'SENDING') return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100dvh', gap: 20, background: 'var(--bg)' }}>
            <Spinner />
            <p style={{ color: 'var(--navy)', fontWeight: 700 }}>Submitting your report…</p>
        </div>
    );

    /* ── S6 Success ── */
    if (step === 'SUCCESS') return (
        <div className="success-overlay">
            <div className="success-circle animate-in">
                <Icons.CheckCircle2 size={60} strokeWidth={2.5} />
            </div>
            <h1 style={{ fontSize: 32, fontWeight: 800, margin: '0 0 8px' }}>Report Sent!</h1>
            <p style={{ fontSize: 16, color: 'rgba(255,255,255,.8)', marginBottom: 32, maxWidth: 280 }}>
                Your {selected?.label} issue has been registered with the GP.
            </p>

            {/* Ticket box */}
            <div style={{
                background: 'rgba(255,255,255,.15)', border: '1.5px solid rgba(255,255,255,.25)',
                borderRadius: 14, padding: '20px 28px', width: '100%', maxWidth: 300, marginBottom: 32,
                backdropFilter: 'blur(8px)'
            }}>
                <div style={{ fontSize: 12, opacity: .7, marginBottom: 6, fontWeight: 600, letterSpacing: '.06em' }}>TICKET ID</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 28, fontWeight: 800, letterSpacing: '.04em' }}>{ticketId}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, fontSize: 13 }}>
                    <span style={{ opacity: .7 }}>Issue Type</span>
                    <span style={{ fontWeight: 700 }}>{selected?.label}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 13 }}>
                    <span style={{ opacity: .7 }}>Est. Resolution</span>
                    <span style={{ fontWeight: 700 }}>7 Days</span>
                </div>
            </div>

            <button
                onClick={() => navigate('/app')}
                style={{
                    background: 'white', color: 'var(--emerald)',
                    padding: '16px 40px', borderRadius: 'var(--r-btn)', border: 'none',
                    fontWeight: 800, fontSize: 16, cursor: 'pointer',
                    boxShadow: '0 4px 0 0 rgba(0,0,0,.15)',
                }}>
                Back to Home →
            </button>

            <button onClick={() => navigate('/app/issues')}
                style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,.7)', marginTop: 14, cursor: 'pointer', fontWeight: 600, fontSize: 13, textDecoration: 'underline' }}>
                Track my issues
            </button>
        </div>
    );

    return null;
}
