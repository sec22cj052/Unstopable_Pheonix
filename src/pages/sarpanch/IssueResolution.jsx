import React, { useState } from 'react';
import { Icons } from '../../components/Icons';

// Using picsum.photos which is 100% reliable — no auth needed
const REPORTS = [
    {
        id: 'GD-1024',
        citizen: 'Ramesh Kumar',
        type: 'Water',
        title: 'Broken handpump near well',
        ward: 'Ward 2',
        date: '2 days ago',
        photo: 'https://picsum.photos/seed/water-handpump/400/300',
        status: 'Pending',
    },
    {
        id: 'GD-1018',
        citizen: 'Priya Sharma',
        type: 'Road',
        title: 'Pothole — 3m wide, dangerous',
        ward: 'Ward 4',
        date: '3 days ago',
        photo: 'https://picsum.photos/seed/road-damage/400/300',
        status: 'In Progress',
    },
    {
        id: 'GD-0998',
        citizen: 'Suresh Babu',
        type: 'Electric',
        title: 'Dead streetlight, hazardous',
        ward: 'Ward 1',
        date: '5 days ago',
        photo: 'https://picsum.photos/seed/electric-pole/400/300',
        status: 'In Progress',
    },
    {
        id: 'GD-0923',
        citizen: 'Laxmi Patil',
        type: 'Waste',
        title: 'Garbage not collected 2 weeks',
        ward: 'Ward 3',
        date: '1 week ago',
        photo: 'https://picsum.photos/seed/waste-dump/400/300',
        status: 'Stalled',
    },
];

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Resolved', 'Stalled'];

function statusInfo(status) {
    const map = {
        Resolved: { dot: 'dot dot-green', color: 'var(--emerald)', bg: 'var(--emerald-bg)' },
        'In Progress': { dot: 'dot dot-yellow', color: 'var(--warning)', bg: 'var(--warning-bg)' },
        Stalled: { dot: 'dot dot-red', color: 'var(--danger)', bg: 'var(--danger-bg)' },
        Pending: { dot: 'dot dot-yellow', color: 'var(--warning)', bg: 'var(--warning-bg)' },
    };
    return map[status] || map['Pending'];
}

// Fallback icon if image fails, shown inside a colored box
function IssueThumbnail({ src, type, status }) {
    const [errored, setErrored] = useState(false);
    const si = statusInfo(status);

    if (errored) {
        return (
            <div style={{
                width: '100%', height: '100%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'var(--bg)', flexDirection: 'column', gap: 4,
            }}>
                <Icons.Camera size={24} color="var(--text-muted)" strokeWidth={1.5} />
                <span style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600 }}>{type}</span>
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={type}
            onError={() => setErrored(true)}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
    );
}

export default function IssueResolution() {
    const [issues, setIssues] = useState(REPORTS);
    const [filter, setFilter] = useState('All');
    const [selected, setSelected] = useState(null);

    const filtered = issues.filter(i => filter === 'All' || i.status === filter);

    const updateStatus = (id, status) => {
        setIssues(is => is.map(i => i.id === id ? { ...i, status } : i));
        setSelected(s => s?.id === id ? { ...s, status } : s);
    };

    return (
        <div style={{ background: 'var(--bg)', minHeight: '100dvh', paddingBottom: 80 }}>
            {/* Header */}
            <div className="page-header">
                <h1 style={{ color: 'white', margin: 0, fontSize: 22, fontWeight: 800 }}>Issue Resolution</h1>
                <p className="page-header-sub">
                    {issues.length} reports · {issues.filter(i => i.status === 'Pending').length} pending
                </p>
            </div>

            {/* Filter Tabs */}
            <div style={{
                padding: '10px 16px',
                background: 'var(--surface)',
                borderBottom: '1px solid var(--border)',
                overflowX: 'auto',
            }} className="no-scrollbar">
                <div style={{ display: 'flex', gap: 8, width: 'max-content' }}>
                    {['All', 'Pending', 'In Progress', 'Stalled', 'Resolved'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            style={{
                                padding: '7px 16px',
                                borderRadius: 999,
                                border: '1.5px solid',
                                borderColor: filter === f ? 'var(--navy)' : 'var(--border)',
                                background: filter === f ? 'var(--navy)' : 'white',
                                color: filter === f ? 'white' : 'var(--text-muted)',
                                fontWeight: 700,
                                fontSize: 13,
                                cursor: 'pointer',
                                whiteSpace: 'nowrap',
                                transition: 'all .15s',
                            }}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Issue List */}
            <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {filtered.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-muted)' }}>
                        <Icons.CheckCircle size={48} strokeWidth={1} style={{ display: 'block', margin: '0 auto 12px', opacity: .3 }} />
                        <p style={{ fontWeight: 600, fontSize: 14 }}>No issues in this filter</p>
                    </div>
                )}
                {filtered.map((issue, i) => {
                    const si = statusInfo(issue.status);
                    return (
                        <div
                            key={issue.id}
                            className={`card animate-in animate-in-${Math.min(i + 1, 5)}`}
                            style={{ cursor: 'pointer', overflow: 'hidden', padding: 0 }}
                            onClick={() => setSelected(issue)}
                        >
                            <div style={{ display: 'flex', alignItems: 'stretch', minHeight: 88 }}>
                                {/* Thumbnail */}
                                <div style={{
                                    width: 88,
                                    flexShrink: 0,
                                    background: 'var(--bg)',
                                    overflow: 'hidden',
                                    position: 'relative',
                                }}>
                                    <IssueThumbnail src={issue.photo} type={issue.type} status={issue.status} />
                                    {/* Type badge on thumb */}
                                    <div style={{
                                        position: 'absolute', bottom: 0, left: 0, right: 0,
                                        background: 'rgba(0,0,0,.5)',
                                        color: 'white',
                                        fontSize: 9,
                                        fontWeight: 800,
                                        letterSpacing: '.06em',
                                        textTransform: 'uppercase',
                                        textAlign: 'center',
                                        padding: '3px 0',
                                    }}>
                                        {issue.type}
                                    </div>
                                </div>

                                {/* Text */}
                                <div style={{ flex: 1, padding: '12px 14px', minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 4 }}>
                                        <span style={{
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: 11,
                                            color: 'var(--text-muted)',
                                            fontWeight: 700,
                                        }}>#{issue.id}</span>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
                                            <span className={si.dot}></span>
                                            <span style={{ fontSize: 11, fontWeight: 700, color: si.color, whiteSpace: 'nowrap' }}>{issue.status}</span>
                                        </div>
                                    </div>
                                    <h3 style={{
                                        fontWeight: 800,
                                        fontSize: 14,
                                        color: 'var(--navy)',
                                        margin: '0 0 4px',
                                        lineHeight: 1.3,
                                        overflow: 'hidden',
                                        display: '-webkit-box',
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: 'vertical',
                                    }}>
                                        {issue.title}
                                    </h3>
                                    <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 }}>
                                        {issue.citizen} · {issue.ward} · {issue.date}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Issue Detail Bottom Sheet */}
            {selected && (
                <div
                    style={{
                        position: 'fixed', inset: 0,
                        background: 'rgba(0,0,0,.5)',
                        backdropFilter: 'blur(4px)',
                        display: 'flex',
                        alignItems: 'flex-end',
                        zIndex: 'var(--z-modal)',
                    }}
                    onClick={() => setSelected(null)}
                >
                    <div
                        style={{
                            background: 'white',
                            borderRadius: '20px 20px 0 0',
                            width: '100%',
                            maxHeight: '85dvh',
                            overflowY: 'auto',
                            paddingBottom: 'env(safe-area-inset-bottom)',
                        }}
                        onClick={e => e.stopPropagation()}
                        className="no-scrollbar"
                    >
                        {/* Drag handle */}
                        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 12, paddingBottom: 4 }}>
                            <div style={{ width: 40, height: 4, borderRadius: 2, background: 'var(--border)' }} />
                        </div>

                        {/* Sheet header */}
                        <div style={{
                            padding: '12px 20px 16px',
                            borderBottom: '1px solid var(--border)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            gap: 12,
                        }}>
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <span style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: 11,
                                    color: 'var(--text-muted)',
                                    fontWeight: 700,
                                }}>#{selected.id}</span>
                                <h2 style={{ fontWeight: 800, fontSize: 17, color: 'var(--navy)', margin: '4px 0 0', lineHeight: 1.3 }}>
                                    {selected.title}
                                </h2>
                                <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: '4px 0 0' }}>
                                    {selected.citizen} · {selected.ward} · {selected.date}
                                </p>
                            </div>
                            <button
                                onClick={() => setSelected(null)}
                                style={{
                                    background: 'var(--bg)',
                                    border: 'none',
                                    borderRadius: '50%',
                                    width: 36, height: 36,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    cursor: 'pointer', flexShrink: 0, color: 'var(--text-muted)',
                                }}
                            >
                                <Icons.Close size={18} />
                            </button>
                        </div>

                        {/* Photo */}
                        <div style={{ height: 200, overflow: 'hidden', background: 'var(--bg)', position: 'relative' }}>
                            <IssueThumbnail src={selected.photo} type={selected.type} status={selected.status} />
                            <div style={{
                                position: 'absolute', top: 12, left: 12, background: 'rgba(0,0,0,.6)',
                                color: 'white', padding: '4px 12px', borderRadius: 6,
                                fontSize: 12, fontWeight: 700, letterSpacing: '.04em',
                                backdropFilter: 'blur(4px)',
                            }}>
                                {selected.type} Issue
                            </div>
                        </div>

                        <div style={{ padding: '20px 20px 0' }}>
                            {/* Status picker */}
                            <div className="form-group" style={{ marginBottom: 16 }}>
                                <label className="form-label">Update Status</label>
                                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
                                    {STATUS_OPTIONS.map(s => {
                                        const active = selected.status === s;
                                        return (
                                            <button
                                                key={s}
                                                onClick={() => updateStatus(selected.id, s)}
                                                style={{
                                                    padding: '9px 16px',
                                                    borderRadius: 999,
                                                    border: '1.5px solid',
                                                    borderColor: active ? 'var(--navy)' : 'var(--border)',
                                                    background: active ? 'var(--navy)' : 'white',
                                                    color: active ? 'white' : 'var(--text-muted)',
                                                    fontWeight: 700,
                                                    fontSize: 13,
                                                    cursor: 'pointer',
                                                    transition: 'all .15s',
                                                }}
                                            >
                                                {s}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Upload After Photo CTA */}
                            <button style={{
                                width: '100%',
                                padding: '16px',
                                borderRadius: 'var(--r-btn)',
                                background: 'var(--emerald)',
                                color: 'white',
                                border: 'none',
                                fontWeight: 800,
                                fontSize: 15,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 10,
                                boxShadow: '0 2px 0 0 var(--emerald-dark)',
                                marginBottom: 12,
                            }}>
                                <Icons.Camera size={20} /> Upload After Photo
                            </button>

                            {/* Resolved notification */}
                            {selected.status === 'Resolved' && (
                                <div style={{
                                    background: 'var(--emerald-bg)',
                                    border: '1.5px solid var(--emerald)',
                                    borderRadius: 'var(--r-btn)',
                                    padding: '12px 16px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 8,
                                    marginBottom: 12,
                                }}>
                                    <Icons.CheckCircle size={18} color="var(--emerald)" />
                                    <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--emerald-dark)' }}>
                                        Marked Resolved — Citizen will be notified via SMS
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Bottom padding for safe area */}
                        <div style={{ height: 24 }} />
                    </div>
                </div>
            )}
        </div>
    );
}
