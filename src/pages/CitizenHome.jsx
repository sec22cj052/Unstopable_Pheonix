import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Icons } from '../components/Icons';

/* ── Mock data hook ── */
function useHomeData() {
    const [data, setData] = useState({
        fundBalance: 842500,
        fundSpent: 581000,
        fundTotal: 1200000,
        trustIndex: 68,
        activeProjects: 6,
        openIssues: 14,
        projects: [
            { id: 1, name: 'School Boundary Wall', status: 'On Track', progress: 40, budget: 450000 },
            { id: 2, name: 'Main Road Repair', status: 'At Risk', progress: 92, budget: 800000 },
            { id: 3, name: 'Community Hall', status: 'Stalled', progress: 20, budget: 350000 },
        ],
    });
    return data;
}

export default function CitizenHome() {
    const { user } = useAuth();
    const data = useHomeData();

    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

    const spent = data.fundSpent;
    const total = data.fundTotal;
    const remain = total - spent;
    const spentPct = Math.round((spent / total) * 100);
    const remPct = 100 - spentPct;

    return (
        <div style={{ background: 'var(--bg)', minHeight: '100dvh', paddingBottom: 80 }}>

            {/* ── Navy Header Strip ── */}
            <header className="page-header" style={{ paddingBottom: 32 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                    <div>
                        <p style={{ color: 'rgba(255,255,255,.55)', fontSize: 13, fontWeight: 600, marginBottom: 4 }}>
                            {greeting},
                        </p>
                        <h1 style={{ color: 'white', fontSize: 22, fontWeight: 800, margin: 0 }}>
                            {user?.name?.split(' ')[0]} 👋
                        </h1>
                        <p style={{ color: 'rgba(255,255,255,.5)', fontSize: 12, marginTop: 4 }}>
                            {user?.gpName} · {user?.ward}
                        </p>
                    </div>
                    <div style={{
                        width: 44, height: 44, borderRadius: '50%',
                        background: 'rgba(255,255,255,.15)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'white', fontWeight: 800, fontSize: 18, flexShrink: 0
                    }}>
                        {user?.avatar || user?.name?.[0] || 'U'}
                    </div>
                </div>

                {/* Mini stat strip */}
                <div style={{ display: 'flex', gap: 16, marginTop: 20 }}>
                    {[
                        { label: 'Trust Index', value: `${data.trustIndex}%`, color: 'var(--emerald)' },
                        { label: 'Projects', value: data.activeProjects, color: 'white' },
                        { label: 'My Issues', value: data.openIssues, color: 'var(--warning)' },
                    ].map(s => (
                        <div key={s.label} style={{ flex: 1, background: 'rgba(255,255,255,.08)', borderRadius: 10, padding: '10px 12px' }}>
                            <div style={{ fontSize: 20, fontWeight: 800, color: s.color, fontFamily: 'var(--font-mono)' }}>{s.value}</div>
                            <div style={{ fontSize: 11, color: 'rgba(255,255,255,.5)', marginTop: 2, fontWeight: 600 }}>{s.label}</div>
                        </div>
                    ))}
                </div>
            </header>

            <div style={{ padding: '0 16px', marginTop: -16 }}>

                {/* ── Giant FAB ── */}
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24, marginTop: 8 }}>
                    <NavLink to="/app/report" className="fab-giant" aria-label="Report an issue">
                        <Icons.Camera size={52} strokeWidth={1.5} />
                        <span className="fab-giant-label">Report<br />Issue</span>
                    </NavLink>
                </div>

                {/* ── Fund Summary Card ── */}
                <div className="card-fund animate-in animate-in-1" style={{ padding: '20px', marginBottom: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.06em' }}>GP Fund Balance</span>
                        <NavLink to="/app/funds" style={{ fontSize: 12, fontWeight: 700, color: 'var(--navy)', textDecoration: 'underline' }}>View Details</NavLink>
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 36, fontWeight: 800, color: 'var(--navy)', letterSpacing: '.02em', margin: '4px 0 14px' }}>
                        ₹ {data.fundBalance.toLocaleString('en-IN')}
                    </div>

                    {/* Stacked bar */}
                    <div className="fund-bar-track" style={{ borderColor: 'var(--border)', border: '1.5px solid var(--border)', height: 32 }}>
                        <div className="fund-bar-segment" style={{ background: 'var(--emerald)', width: `${remPct}%` }}>
                            Remaining {remPct}%
                        </div>
                        <div className="fund-bar-segment" style={{ background: 'var(--danger)', width: `${spentPct}%`, justifyContent: 'flex-end' }}>
                            Spent {spentPct}%
                        </div>
                    </div>
                </div>

                {/* ── Projects ── */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '20px 0 10px' }}>
                    <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--navy)', margin: 0 }}>Active Projects</h2>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{data.activeProjects} total</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {data.projects.map((p, i) => {
                        const statusColor = p.status === 'On Track' ? 'var(--emerald)' : p.status === 'At Risk' ? 'var(--warning)' : 'var(--danger)';
                        const dotClass = p.status === 'On Track' ? 'dot dot-green' : p.status === 'At Risk' ? 'dot dot-yellow' : 'dot dot-red';
                        const barColor = p.status === 'On Track' ? 'var(--emerald)' : p.status === 'At Risk' ? 'var(--warning)' : 'var(--danger)';
                        return (
                            <div key={p.id} className={`card animate-in animate-in-${i + 1}`} style={{ padding: '16px', overflow: 'visible' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--navy)', marginBottom: 2 }}>{p.name}</div>
                                        <div style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                                            Budget: ₹{(p.budget / 1000).toFixed(0)}k
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                        <span className={dotClass}></span>
                                        <span style={{ fontSize: 12, fontWeight: 700, color: statusColor }}>{p.status}</span>
                                    </div>
                                </div>
                                {/* Progress bar */}
                                <div style={{ background: 'var(--bg)', borderRadius: 4, height: 6, overflow: 'hidden' }}>
                                    <div style={{ height: '100%', width: `${p.progress}%`, background: barColor, borderRadius: 4, transition: 'width .4s' }}></div>
                                </div>
                                <div style={{ textAlign: 'right', fontSize: 11, color: 'var(--text-muted)', marginTop: 4, fontWeight: 600 }}>{p.progress}%</div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
