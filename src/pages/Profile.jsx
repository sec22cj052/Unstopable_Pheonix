import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Icons } from '../components/Icons';

const LANGS = [
    { code: 'en', label: 'English', script: 'English' },
    { code: 'hi', label: 'हिन्दी', script: 'Hindi' },
    { code: 'ta', label: 'தமிழ்', script: 'Tamil' },
    { code: 'te', label: 'తెలుగు', script: 'Telugu' },
];

export default function Profile() {
    const { user, logout, updateUser } = useAuth();
    const navigate = useNavigate();
    const [showLang, setShowLang] = useState(false);

    const handleLogout = () => { logout(); navigate('/'); };

    const MENU_ITEMS = [
        { icon: Icons.FileText, label: 'My Ration Card', sub: user?.rationCard ? '••••' + user.rationCard.slice(-4) : 'Not linked' },
        { icon: Icons.Bell, label: 'Notifications', sub: 'All enabled' },
        { icon: Icons.Globe, label: 'Language', sub: LANGS.find(l => l.code === user?.lang)?.label || 'English', onClick: () => setShowLang(true) },
        { icon: Icons.Info, label: 'Help & Support', sub: 'FAQ, Contact GP' },
        { icon: Icons.Settings, label: 'App Settings', sub: 'Theme, Data usage' },
    ];

    return (
        <div style={{ background: 'var(--bg)', minHeight: '100dvh', paddingBottom: 80 }}>

            {/* Header */}
            <div style={{ background: 'var(--navy)', padding: '28px 20px 48px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', right: -30, bottom: -30, width: 180, height: 180, borderRadius: '50%', background: 'rgba(255,255,255,.04)' }}></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{
                        width: 64, height: 64, borderRadius: '50%',
                        background: 'var(--emerald)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 26, fontWeight: 800, color: 'white', flexShrink: 0,
                        border: '3px solid rgba(255,255,255,.25)'
                    }}>
                        {user?.avatar || user?.name?.[0] || 'U'}
                    </div>
                    <div>
                        <h1 style={{ color: 'white', fontSize: 22, fontWeight: 800, margin: 0 }}>{user?.name}</h1>
                        <p style={{ color: 'rgba(255,255,255,.6)', fontSize: 13, margin: '4px 0 0' }}>
                            {user?.ward} · +91 {user?.mobile}
                        </p>
                        <div style={{ marginTop: 8 }}>
                            <span style={{ background: 'rgba(255,255,255,.15)', border: '1px solid rgba(255,255,255,.2)', borderRadius: 999, padding: '3px 12px', fontSize: 11, fontWeight: 700, color: 'white', letterSpacing: '.04em' }}>
                                ✓ Verified Citizen
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats strip */}
            <div style={{ margin: '0 16px', marginTop: -24, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                {[
                    { label: 'Issues Raised', value: 5, color: 'var(--navy)' },
                    { label: 'Resolved', value: 2, color: 'var(--emerald)' },
                    { label: 'In Progress', value: 2, color: 'var(--warning)' },
                ].map(s => (
                    <div key={s.label} className="card" style={{ padding: '14px 12px', textAlign: 'center', border: '1.5px solid var(--border)' }}>
                        <div style={{ fontSize: 26, fontWeight: 800, color: s.color, fontFamily: 'var(--font-mono)' }}>{s.value}</div>
                        <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 700, marginTop: 2 }}>{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Menu list */}
            <div style={{ margin: '20px 16px 0', display: 'flex', flexDirection: 'column', gap: 0 }}>
                <div className="card" style={{ overflow: 'hidden', padding: 0, marginBottom: 12 }}>
                    {MENU_ITEMS.map((item, i) => (
                        <button
                            key={i}
                            onClick={item.onClick}
                            style={{
                                width: '100%', background: 'white', border: 'none', borderBottom: i < MENU_ITEMS.length - 1 ? '1px solid var(--border)' : 'none',
                                padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 14,
                                cursor: 'pointer', textAlign: 'left', minHeight: 64,
                            }}>
                            <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <item.icon size={20} color="var(--navy)" />
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--navy)' }}>{item.label}</div>
                                {item.sub && <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 1 }}>{item.sub}</div>}
                            </div>
                            <Icons.ChevronRight size={16} color="var(--text-muted)" />
                        </button>
                    ))}
                </div>

                {/* Logout */}
                <button
                    onClick={handleLogout}
                    style={{
                        width: '100%', background: 'white', border: '2px solid var(--danger-bg)',
                        borderRadius: 'var(--r-card)', padding: '16px 18px',
                        display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer', minHeight: 56,
                    }}>
                    <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--danger-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icons.Logout size={20} color="var(--danger)" />
                    </div>
                    <span style={{ fontWeight: 700, fontSize: 15, color: 'var(--danger)' }}>Logout</span>
                </button>

                <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--text-light)', marginTop: 20, fontWeight: 600 }}>
                    GramDrishti v1.0.0 · Node: {user?.gpCode || 'MH-CHN-NDP-001'}
                </p>
            </div>

            {/* Language Picker Modal */}
            {showLang && (
                <div style={{
                    position: 'fixed', inset: 0, background: 'rgba(0,0,0,.5)', backdropFilter: 'blur(4px)',
                    display: 'flex', alignItems: 'flex-end', zIndex: 'var(--z-modal)',
                }} onClick={() => setShowLang(false)}>
                    <div style={{ background: 'white', borderRadius: '20px 20px 0 0', width: '100%', padding: '24px 20px 40px', maxHeight: '60dvh', overflowY: 'auto' }}
                        onClick={e => e.stopPropagation()}>
                        <h2 style={{ fontWeight: 800, fontSize: 20, color: 'var(--navy)', marginBottom: 20, textAlign: 'center' }}>Select Language</h2>
                        {LANGS.map(l => (
                            <button key={l.code}
                                onClick={() => { updateUser({ lang: l.code }); setShowLang(false); }}
                                style={{
                                    width: '100%', padding: '16px 18px', display: 'flex', background: 'none', border: 'none',
                                    borderBottom: '1px solid var(--border)', alignItems: 'center', cursor: 'pointer',
                                }}>
                                <div style={{ flex: 1, textAlign: 'left' }}>
                                    <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--navy)' }}>{l.label}</div>
                                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{l.script}</div>
                                </div>
                                {(user?.lang || 'en') === l.code && <Icons.Check size={20} color="var(--emerald)" strokeWidth={3} />}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
