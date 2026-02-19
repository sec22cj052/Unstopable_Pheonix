import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Icons } from '../../components/Icons';

const OFFICIALS = [
    { name: 'Block Development Officer', person: 'Vijay Mehta', phone: '+91 94235 00001' },
    { name: 'Gram Sewak', person: 'Ramnaresh Tiwari', phone: '+91 94235 00002' },
    { name: 'Junior Engineer', person: 'Supriya Devi', phone: '+91 94235 00003' },
];

export default function SarpanchProfile() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => { logout(); navigate('/'); };

    return (
        <div style={{ background: 'var(--bg)', minHeight: '100dvh', paddingBottom: 80 }}>
            {/* Header */}
            <div style={{ background: 'var(--navy)', padding: '28px 20px 40px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', right: -40, bottom: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,.04)' }}></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--warning)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 800, color: 'white', flexShrink: 0, border: '3px solid rgba(255,255,255,.25)' }}>
                        {user?.avatar || 'S'}
                    </div>
                    <div>
                        <h1 style={{ color: 'white', fontSize: 22, fontWeight: 800, margin: 0 }}>{user?.name || 'Sunita Devi'}</h1>
                        <p style={{ color: 'rgba(255,255,255,.6)', fontSize: 13, margin: '4px 0 0' }}>Sarpanch · +91 {user?.mobile || '9823456789'}</p>
                        <span style={{ display: 'inline-block', marginTop: 8, background: 'rgba(255,255,255,.15)', border: '1px solid rgba(255,255,255,.2)', borderRadius: 999, padding: '3px 12px', fontSize: 11, fontWeight: 700, color: 'white', letterSpacing: '.04em' }}>
                            🏛️ Official
                        </span>
                    </div>
                </div>
            </div>

            <div style={{ padding: '0 16px', paddingBottom: 80 }}>
                {/* GP Info Card */}
                <div className="card" style={{ marginTop: 20, marginBottom: 20, padding: '18px 20px' }}>
                    <h2 style={{ fontWeight: 800, fontSize: 15, color: 'var(--navy)', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Icons.Building size={18} color="var(--emerald)" /> GP Information
                    </h2>
                    {[
                        { label: 'GP Name', value: user?.gpName || 'Nandapur Gram Panchayat' },
                        { label: 'GP Code', value: user?.gpCode || 'MH-CHN-NDP-001', mono: true },
                        { label: 'District', value: user?.district || 'Chandrapur' },
                        { label: 'State', value: user?.state || 'Maharashtra' },
                        { label: 'Population', value: '4,280 residents · 6 wards' },
                    ].map(r => (
                        <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                            <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{r.label}</span>
                            <span style={{ fontWeight: 700, color: 'var(--navy)', fontFamily: r.mono ? 'var(--font-mono)' : 'var(--font)', letterSpacing: r.mono ? '.06em' : 'normal' }}>{r.value}</span>
                        </div>
                    ))}
                </div>

                {/* Officials */}
                <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--navy)', margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Icons.Users size={18} color="var(--navy)" /> Block Officials
                </h2>
                <div className="card" style={{ marginBottom: 20, overflow: 'hidden', padding: 0 }}>
                    {OFFICIALS.map((o, i) => (
                        <div key={i} style={{ padding: '14px 16px', borderBottom: i < OFFICIALS.length - 1 ? '1px solid var(--border)' : 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 16, fontWeight: 700, color: 'var(--navy)' }}>
                                {o.person.charAt(0)}
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--navy)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{o.person}</div>
                                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{o.name}</div>
                            </div>
                            <a href={`tel:${o.phone}`} style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--emerald-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', flexShrink: 0 }}>
                                <Icons.Phone size={16} color="var(--emerald)" />
                            </a>
                        </div>
                    ))}
                </div>

                {/* Settings */}
                <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--navy)', margin: '0 0 10px' }}>Settings</h2>
                <div className="card" style={{ marginBottom: 20, overflow: 'hidden', padding: 0 }}>
                    {[
                        { icon: Icons.Bell, label: 'Notifications', sub: 'SMS + in-app alerts' },
                        { icon: Icons.Lock, label: 'Change GP Password', sub: 'Last changed 30 days ago' },
                        { icon: Icons.FileText, label: 'Annual Report', sub: 'Generate PDF for audit' },
                        { icon: Icons.Download, label: 'Export Data', sub: 'Projects, funds, issues CSV' },
                    ].map((item, i) => (
                        <button key={i}
                            style={{ width: '100%', background: 'white', border: 'none', borderBottom: `1px solid var(--border)`, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', textAlign: 'left', minHeight: 56 }}>
                            <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <item.icon size={18} color="var(--navy)" />
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--navy)' }}>{item.label}</div>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 1 }}>{item.sub}</div>
                            </div>
                            <Icons.ChevronRight size={16} color="var(--text-muted)" />
                        </button>
                    ))}
                </div>

                {/* Logout */}
                <button onClick={handleLogout}
                    style={{ width: '100%', background: 'white', border: '2px solid var(--danger-bg)', borderRadius: 'var(--r-card)', padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', minHeight: 56 }}>
                    <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--danger-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icons.Logout size={20} color="var(--danger)" />
                    </div>
                    <span style={{ fontWeight: 700, fontSize: 15, color: 'var(--danger)' }}>Logout</span>
                </button>
            </div>
        </div>
    );
}
