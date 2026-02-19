import React, { useState } from 'react';
import { Icons } from '../../components/Icons';

const ALERTS_DATA = [
    { id: 1, title: 'Community Hall Stalled', desc: 'No activity for 15 days. Contractor Ramesh & Co. unresponsive. ₹70k disbursed with 0 progress this week.', severity: 'critical', project: 'Community Hall', date: 'Today', dismissed: false },
    { id: 2, title: 'Road Budget Overrun Projected', desc: 'Material costs up 15%. At current spend rate, project will exceed budget by ₹50,000 in 5 days.', severity: 'high', project: 'Main Road Repair', date: 'Yesterday', dismissed: false },
    { id: 3, title: 'No NREGA Muster posted in 10d', desc: 'Workers have been deployed but muster roll not updated. Compliance risk under NREGA guidelines.', severity: 'high', project: 'Borewell Ward 4', date: '2d ago', dismissed: false },
    { id: 4, title: 'Monsoon Weather Risk', desc: 'IMD forecast: 40mm rains Fri–Sun. Outdoor paving work for road project should be halted.', severity: 'medium', project: 'Road Widening', date: '3d ago', dismissed: false },
    { id: 5, title: 'Audit Period Due in 7 Days', desc: 'Q4 financial audit submission deadline is Feb 28. Upload all receipts and payment proofs.', severity: 'medium', project: 'GP Finance', date: '3d ago', dismissed: false },
];

const SEV_MAP = {
    critical: { bg: '#FFF5F5', border: 'var(--danger)', badge: 'badge-danger', icon_color: 'var(--danger)', label: 'CRITICAL' },
    high: { bg: '#FFFBEB', border: 'var(--warning)', badge: 'badge-warning', icon_color: 'var(--warning)', label: 'HIGH' },
    medium: { bg: '#EFF6FF', border: 'var(--info)', badge: 'badge-info', icon_color: 'var(--info)', label: 'MEDIUM' },
};

export default function RiskAlerts() {
    const [alerts, setAlerts] = useState(ALERTS_DATA);
    const dismiss = (id) => setAlerts(a => a.map(x => x.id === id ? { ...x, dismissed: true } : x));

    const active = alerts.filter(a => !a.dismissed);
    const dismissed = alerts.filter(a => a.dismissed);

    return (
        <div style={{ background: 'var(--bg)', minHeight: '100dvh', paddingBottom: 80 }}>
            <div className="page-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Icons.Alert size={22} color="var(--warning)" />
                    <h1 style={{ color: 'white', margin: 0, fontSize: 22, fontWeight: 800 }}>Risk Alerts</h1>
                </div>
                <p className="page-header-sub">{active.length} active alerts from the risk engine</p>
            </div>

            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {active.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '48px 16px', color: 'var(--text-muted)' }}>
                        <Icons.CheckCircle size={48} strokeWidth={1} style={{ display: 'block', margin: '0 auto 12px', opacity: .3 }} />
                        <p style={{ fontWeight: 700 }}>No active alerts. All clear.</p>
                    </div>
                )}

                {active.map((a, i) => {
                    const s = SEV_MAP[a.severity];
                    return (
                        <div key={a.id} className={`animate-in animate-in-${Math.min(i + 1, 5)}`}
                            style={{ background: s.bg, borderRadius: 'var(--r-card)', borderLeft: `5px solid ${s.border}`, padding: '18px 16px', boxShadow: 'var(--shadow-card)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, gap: 8 }}>
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, flex: 1 }}>
                                    {a.severity === 'critical' || a.severity === 'high'
                                        ? <Icons.Alert size={20} color={s.icon_color} style={{ flexShrink: 0, marginTop: 1 }} />
                                        : <Icons.Info size={20} color={s.icon_color} style={{ flexShrink: 0, marginTop: 1 }} />
                                    }
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <h3 style={{ fontWeight: 800, fontSize: 15, color: 'var(--navy)', margin: '0 0 6px', lineHeight: 1.3 }}>{a.title}</h3>
                                        <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: '0 0 10px', lineHeight: 1.5 }}>{a.desc}</p>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>
                                            <span className={`badge ${s.badge}`}>{s.label}</span>
                                            <span>📋 {a.project}</span>
                                            <span>🕐 {a.date}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
                                <button style={{ padding: '8px 18px', borderRadius: 8, background: 'var(--navy)', color: 'white', border: 'none', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>
                                    Take Action
                                </button>
                                <button onClick={() => dismiss(a.id)}
                                    style={{ padding: '8px 18px', borderRadius: 8, background: 'rgba(0,0,0,.05)', color: 'var(--text-muted)', border: '1.5px solid rgba(0,0,0,.1)', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>
                                    Dismiss
                                </button>
                            </div>
                        </div>
                    );
                })}

                {dismissed.length > 0 && (
                    <details style={{ marginTop: 4 }}>
                        <summary style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', cursor: 'pointer', listStyle: 'none', display: 'flex', alignItems: 'center', gap: 6, padding: '8px 0' }}>
                            <Icons.Eye size={16} />  {dismissed.length} dismissed alert{dismissed.length > 1 ? 's' : ''}
                        </summary>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
                            {dismissed.map(a => (
                                <div key={a.id} style={{ background: 'var(--surface)', borderRadius: 10, padding: '12px 14px', border: '1px solid var(--border)', opacity: .6 }}>
                                    <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--navy)', marginBottom: 2 }}>{a.title}</div>
                                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{a.project} · {a.date}</div>
                                </div>
                            ))}
                        </div>
                    </details>
                )}
            </div>
        </div>
    );
}
