import React, { useState } from 'react';
import { Icons } from '../components/Icons';

const ISSUES = [
    { id: 'GD-1024', type: 'Water', title: 'Broken handpump near well', status: 'Pending', ward: 'Ward 2', date: '2 days ago', contractor: null, estimate: null, updates: 1, reason: null },
    { id: 'GD-0982', type: 'Road', title: 'Pothole on Main Street', status: 'In Progress', ward: 'Ward 4', date: '5 days ago', contractor: 'Raju Works', estimate: '3 days', updates: 3, reason: null },
    { id: 'GD-0871', type: 'Electric', title: 'Streetlight flickering nightly', status: 'Resolved', ward: 'Ward 1', date: '2 weeks ago', contractor: 'MSEDCL', estimate: null, updates: 2, reason: null },
    { id: 'GD-0543', type: 'Waste', title: 'Garbage dump overflow', status: 'Stalled', ward: 'Ward 3', date: '1 month ago', contractor: null, estimate: null, updates: 5, reason: 'Budget pending' },
    { id: 'GD-0412', type: 'School', title: 'Leaking roof in classroom 3', status: 'In Progress', ward: 'Ward 1', date: '3 weeks ago', contractor: 'BuildEx', estimate: '1 week', updates: 2, reason: null },
];

const FILTERS = ['All', 'Pending', 'In Progress', 'Done', 'Stalled'];

const TIMELINE = [
    { key: 'Reported', statuses: ['Pending', 'In Progress', 'Resolved', 'Stalled'] },
    { key: 'Assigned', statuses: ['In Progress', 'Resolved', 'Stalled'] },
    { key: 'Resolved', statuses: ['Resolved'] },
];

function dotClass(status) {
    if (status === 'Resolved') return 'dot dot-green';
    if (status === 'In Progress') return 'dot dot-yellow';
    if (status === 'Stalled') return 'dot dot-red';
    return 'dot dot-yellow'; // Pending
}

function statusBadge(status) {
    const map = {
        'Resolved': { bg: 'var(--emerald-bg)', color: 'var(--emerald-dark)' },
        'In Progress': { bg: 'var(--warning-bg)', color: '#92400E' },
        'Stalled': { bg: 'var(--danger-bg)', color: 'var(--danger)' },
        'Pending': { bg: '#F1F5F9', color: 'var(--navy-mid)' },
    };
    const s = map[status] || map['Pending'];
    return (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: s.bg, color: s.color, padding: '3px 10px', borderRadius: 999, fontSize: 11, fontWeight: 700, letterSpacing: '.04em', textTransform: 'uppercase' }}>
            <span className={dotClass(status)}></span>{status}
        </span>
    );
}

export default function MyIssues() {
    const [filter, setFilter] = useState('All');
    const [expanded, setExpanded] = useState(null);

    const filtered = ISSUES.filter(i => {
        if (filter === 'All') return true;
        if (filter === 'Done') return i.status === 'Resolved';
        return i.status === filter;
    });

    return (
        <div style={{ background: 'var(--bg)', minHeight: '100dvh', paddingBottom: 80 }}>
            <div className="page-header">
                <h1 style={{ color: 'white', margin: 0, fontSize: 22, fontWeight: 800 }}>My Issues</h1>
                <p className="page-header-sub">{ISSUES.length} reports total</p>
            </div>

            {/* Filter Tabs */}
            <div style={{ padding: '12px 16px', background: 'var(--surface)', borderBottom: '1px solid var(--border)', overflowX: 'auto' }}>
                <div style={{ display: 'flex', gap: 8, width: 'max-content' }}>
                    {FILTERS.map(f => (
                        <button key={f} onClick={() => setFilter(f)}
                            style={{
                                padding: '8px 18px', borderRadius: 999, border: '1.5px solid',
                                borderColor: filter === f ? 'var(--navy)' : 'var(--border)',
                                background: filter === f ? 'var(--navy)' : 'white',
                                color: filter === f ? 'white' : 'var(--text-muted)',
                                fontWeight: 700, fontSize: 13, cursor: 'pointer', whiteSpace: 'nowrap',
                                transition: 'all .15s',
                            }}>
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Issue List */}
            <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {filtered.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-muted)' }}>
                        <Icons.Other size={48} strokeWidth={1} style={{ margin: '0 auto 12px', display: 'block', opacity: .3 }} />
                        <p style={{ fontSize: 14, fontWeight: 600 }}>No issues in this filter</p>
                    </div>
                )}
                {filtered.map((issue, i) => {
                    const isOpen = expanded === issue.id;
                    return (
                        <div key={issue.id} className={`card animate-in animate-in-${Math.min(i + 1, 6)}`}>
                            <div style={{ padding: '16px 16px 0' }}>
                                {/* Top row */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6, flexWrap: 'wrap' }}>
                                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', background: 'var(--bg)', padding: '2px 8px', borderRadius: 4 }}>#{issue.id}</span>
                                            <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)' }}>{issue.ward} · {issue.date}</span>
                                        </div>
                                        <h3 style={{ fontWeight: 800, fontSize: 16, color: 'var(--navy)', margin: 0, lineHeight: 1.3 }}>{issue.title}</h3>
                                        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{issue.type} Issue</p>
                                    </div>
                                    <div style={{ flexShrink: 0, marginLeft: 12 }}>
                                        {statusBadge(issue.status)}
                                    </div>
                                </div>

                                {/* 3-step mini timeline */}
                                <div className="mini-timeline">
                                    {TIMELINE.map((t, ti) => {
                                        const isDone = t.statuses.includes(issue.status);
                                        const isActive = ti === 0 ? issue.status === 'Pending'
                                            : ti === 1 ? issue.status === 'In Progress' || issue.status === 'Stalled'
                                                : issue.status === 'Resolved';
                                        return (
                                            <React.Fragment key={t.key}>
                                                <div className="timeline-step">
                                                    <div className={`timeline-dot ${isDone ? 'done' : isActive ? 'active' : ''}`}>
                                                        {isDone && <Icons.Check size={10} color="white" strokeWidth={3} />}
                                                    </div>
                                                    <div className="timeline-label">{t.key}</div>
                                                </div>
                                                {ti < TIMELINE.length - 1 && (
                                                    <div className={`timeline-line ${isDone && TIMELINE[ti + 1].statuses.includes(issue.status) ? 'done' : ''}`}></div>
                                                )}
                                            </React.Fragment>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Expandable */}
                            <button
                                onClick={() => setExpanded(isOpen ? null : issue.id)}
                                style={{
                                    width: '100%', background: 'none', border: 'none', borderTop: '1px solid var(--border)',
                                    marginTop: 12, padding: '10px 16px',
                                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                    color: 'var(--navy)', fontWeight: 700, fontSize: 13, cursor: 'pointer',
                                }}>
                                <span>Updates ({issue.updates})</span>
                                <Icons.ChevronDown size={16} style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform .2s' }} />
                            </button>

                            {isOpen && (
                                <div style={{ padding: '0 16px 16px', background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
                                    {issue.contractor && (
                                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                                            <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Contractor</span>
                                            <span style={{ fontWeight: 700, color: 'var(--navy)' }}>{issue.contractor}</span>
                                        </div>
                                    )}
                                    {issue.estimate && (
                                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                                            <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Est. Completion</span>
                                            <span style={{ fontWeight: 700, color: 'var(--navy)' }}>{issue.estimate}</span>
                                        </div>
                                    )}
                                    {issue.reason && (
                                        <div style={{ marginTop: 10, background: 'var(--danger-bg)', borderRadius: 8, padding: '10px 14px', display: 'flex', gap: 8, alignItems: 'center' }}>
                                            <Icons.AlertCircle size={16} color="var(--danger)" />
                                            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--danger)' }}>Stall reason: {issue.reason}</span>
                                        </div>
                                    )}
                                    {!issue.contractor && !issue.estimate && !issue.reason && (
                                        <p style={{ fontSize: 13, color: 'var(--text-muted)', padding: '10px 0', margin: 0 }}>Report received. Pending GP review.</p>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
