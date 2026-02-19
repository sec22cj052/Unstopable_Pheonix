import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Icons } from '../../components/Icons';

const ALERTS = [
    { id: 1, title: 'Community Hall Stalled', desc: 'No activity for 15 days. Contractor Ramesh & Co. unresponsive.', severity: 'critical', project: 'Community Hall', action: 'Call Contractor' },
    { id: 2, title: 'Road Work Budget Overrun', desc: 'Material costs up 15%. Projected overrun ₹50,000.', severity: 'high', project: 'Main Road Repair', action: 'Review Budget' },
    { id: 3, title: 'Monsoon Delay Risk', desc: 'Heavy rains forecast next week. Outdoor paving work may halt.', severity: 'medium', project: 'Road Widening', action: 'Acknowledge' },
];

const PROJECTS = [
    { id: 1, name: 'School Boundary Wall', budget: 450000, spent: 180000, status: 'On Track' },
    { id: 2, name: 'Main Road Repair', budget: 800000, spent: 756000, status: 'At Risk' },
    { id: 3, name: 'Community Hall', budget: 350000, spent: 70000, status: 'Stalled' },
];

export default function SarpanchDashboard() {
    const { user } = useAuth();

    const alertColor = (s) => s === 'critical' ? 'alert-critical' : s === 'high' ? 'alert-high' : 'alert-medium';
    const alertIcon = (s) => s === 'critical' || s === 'high' ? <Icons.Alert size={22} color={s === 'critical' ? 'var(--danger)' : 'var(--warning)'} /> : <Icons.Info size={22} color="var(--info)" />;

    return (
        <div style={{ background: 'var(--bg)', minHeight: '100dvh', paddingBottom: 80 }}>
            <div className="page-header" style={{ paddingBottom: 28 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <p style={{ color: 'rgba(255,255,255,.55)', fontSize: 12, fontWeight: 600, margin: '0 0 4px' }}>SARPANCH DASHBOARD</p>
                        <h1 style={{ color: 'white', fontSize: 22, fontWeight: 800, margin: 0 }}>{user?.gpName || 'Nandapur GP'}</h1>
                        <p style={{ color: 'rgba(255,255,255,.5)', fontSize: 12, margin: '4px 0 0' }}>{user?.district || 'Chandrapur'} · {user?.state || 'Maharashtra'}</p>
                    </div>
                    <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(255,255,255,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 18 }}>
                        {user?.avatar || 'S'}
                    </div>
                </div>
            </div>

            <div style={{ padding: '0 16px', paddingBottom: 80 }}>
                {/* Stats Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14, marginBottom: 20 }}>
                    {[
                        { label: 'Fund Balance', value: '₹8.4L', sub: '48% remaining', icon: Icons.Rupee, color: 'var(--navy)' },
                        { label: 'Trust Index', value: '68%', sub: '+4% this month', icon: Icons.Trust, color: 'var(--emerald)' },
                        { label: 'Active Projects', value: '6', sub: '2 at risk', icon: Icons.Projects, color: 'var(--navy)' },
                        { label: 'Open Issues', value: '14', sub: '3 urgent', icon: Icons.Alert, color: 'var(--danger)' },
                    ].map(s => (
                        <div key={s.label} className="card" style={{ padding: '16px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                                <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <s.icon size={18} color={s.color} />
                                </div>
                            </div>
                            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 26, fontWeight: 800, color: s.color }}>{s.value}</div>
                            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--navy)', marginTop: 2 }}>{s.label}</div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{s.sub}</div>
                        </div>
                    ))}
                </div>

                {/* Risk Engine Alerts */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--navy)', margin: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Icons.Alert size={18} color="var(--danger)" /> Risk Alerts
                    </h2>
                    <NavLink to="/sarpanch/alerts" style={{ fontSize: 12, fontWeight: 700, color: 'var(--navy)', textDecoration: 'underline' }}>View All</NavLink>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
                    {ALERTS.map((a, i) => (
                        <div key={a.id} className={`alert-card ${alertColor(a.severity)} animate-in animate-in-${i + 1}`}>
                            <div style={{ paddingTop: 2, flexShrink: 0 }}>{alertIcon(a.severity)}</div>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <h3 style={{ fontWeight: 800, fontSize: 15, color: 'var(--navy)', margin: '0 0 4px' }}>{a.title}</h3>
                                    <span className={`badge badge-${a.severity === 'critical' ? 'danger' : a.severity === 'high' ? 'warning' : 'info'}`} style={{ flexShrink: 0, marginLeft: 8 }}>{a.severity}</span>
                                </div>
                                <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: '0 0 12px', lineHeight: 1.5 }}>{a.desc}</p>
                                <div style={{ display: 'flex', gap: 8 }}>
                                    <button style={{ padding: '7px 16px', borderRadius: 6, background: 'var(--navy)', color: 'white', border: 'none', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>{a.action}</button>
                                    <button style={{ padding: '7px 16px', borderRadius: 6, background: 'white', color: 'var(--text-muted)', border: '1.5px solid var(--border)', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>Dismiss</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Quick Actions */}
                <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--navy)', margin: '0 0 10px' }}>Quick Actions</h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
                    {[
                        { label: 'Add Project', icon: Icons.Plus, to: '/sarpanch/projects', bg: 'var(--navy)', color: 'white' },
                        { label: 'View Issues', icon: Icons.Alert, to: '/sarpanch/issues', bg: 'white', color: 'var(--navy)' },
                        { label: 'Fund Update', icon: Icons.Rupee, to: '/sarpanch/profile', bg: 'white', color: 'var(--navy)' },
                        { label: 'Broadcast', icon: Icons.Send, to: '#', bg: 'white', color: 'var(--navy)' },
                    ].map((a, i) => (
                        <NavLink key={i} to={a.to}
                            style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '16px', borderRadius: 'var(--r-card)', background: a.bg, border: `1.5px solid var(--border)`, boxShadow: 'var(--shadow-card)', textDecoration: 'none', fontWeight: 700, fontSize: 14, color: a.color, minHeight: 56 }}>
                            <a.icon size={20} />
                            {a.label}
                        </NavLink>
                    ))}
                </div>

                {/* Project overview */}
                <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--navy)', margin: '0 0 10px', display: 'flex', justifyContent: 'space-between' }}>
                    Projects
                    <NavLink to="/sarpanch/projects" style={{ fontSize: 12, fontWeight: 700, color: 'var(--navy)', textDecoration: 'underline' }}>Manage →</NavLink>
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {PROJECTS.map((p, i) => {
                        const pct = Math.round((p.spent / p.budget) * 100);
                        const barColor = p.status === 'On Track' ? 'var(--emerald)' : p.status === 'At Risk' ? 'var(--warning)' : 'var(--danger)';
                        const dotCls = p.status === 'On Track' ? 'dot dot-green' : p.status === 'At Risk' ? 'dot dot-yellow' : 'dot dot-red';
                        return (
                            <div key={p.id} className="card" style={{ padding: '14px 16px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <span style={{ fontWeight: 700, fontSize: 14 }}>{p.name}</span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                                        <span className={dotCls}></span>
                                        <span style={{ fontSize: 12, fontWeight: 700, color: barColor }}>{p.status}</span>
                                    </div>
                                </div>
                                <div style={{ height: 8, background: 'var(--bg)', borderRadius: 4, overflow: 'hidden' }}>
                                    <div style={{ height: '100%', width: `${pct}%`, background: barColor, borderRadius: 4 }}></div>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)', marginTop: 4, fontWeight: 600 }}>
                                    <span>₹{(p.spent / 1000).toFixed(0)}k spent</span>
                                    <span>Budget ₹{(p.budget / 1000).toFixed(0)}k ({pct}%)</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
