import React, { useState } from 'react';
import { Icons } from '../../components/Icons';

const INITIAL_PROJECTS = [
    { id: 1, name: 'School Boundary Wall', budget: 450000, spent: 180000, status: 'On Track', progress: 40, contractor: 'BuildEx Pvt Ltd', deadline: '30 Apr 2026', docs: 2 },
    { id: 2, name: 'Main Road Repair', budget: 800000, spent: 756000, status: 'At Risk', progress: 92, contractor: 'RajuWorks', deadline: '15 Mar 2026', docs: 4 },
    { id: 3, name: 'Community Hall', budget: 350000, spent: 70000, status: 'Stalled', progress: 20, contractor: 'Unassigned', deadline: '30 Jun 2026', docs: 1 },
    { id: 4, name: 'Borewell Ward 4', budget: 120000, spent: 0, status: 'Planned', progress: 0, contractor: 'Unassigned', deadline: '15 May 2026', docs: 0 },
];

const STATUS_OPTIONS = ['Planned', 'On Track', 'At Risk', 'Stalled', 'Completed'];

function statusStyle(s) {
    const m = { 'On Track': ['var(--emerald-bg)', 'var(--emerald-dark)'], 'At Risk': ['var(--warning-bg)', '#92400E'], 'Stalled': ['var(--danger-bg)', 'var(--danger)'], 'Planned': ['#F1F5F9', 'var(--navy-mid)'], 'Completed': ['var(--emerald-bg)', 'var(--emerald-dark)'] };
    return m[s] || m['Planned'];
}

export default function ProjectManagement() {
    const [projects, setProjects] = useState(INITIAL_PROJECTS);
    const [addOpen, setAddOpen] = useState(false);
    const [expanded, setExpanded] = useState(null);
    const [newP, setNewP] = useState({ name: '', budget: '', contractor: '', deadline: '' });

    const addProject = (e) => {
        e.preventDefault();
        if (!newP.name || !newP.budget) return;
        setProjects(p => [
            ...p,
            { id: Date.now(), name: newP.name, budget: +newP.budget, spent: 0, status: 'Planned', progress: 0, contractor: newP.contractor || 'Unassigned', deadline: newP.deadline, docs: 0 }
        ]);
        setNewP({ name: '', budget: '', contractor: '', deadline: '' });
        setAddOpen(false);
    };

    return (
        <div style={{ background: 'var(--bg)', minHeight: '100dvh', paddingBottom: 80 }}>
            <div className="page-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 style={{ color: 'white', fontSize: 22, fontWeight: 800, margin: 0 }}>Projects</h1>
                        <p className="page-header-sub">{projects.length} projects</p>
                    </div>
                    <button
                        onClick={() => setAddOpen(true)}
                        style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 16px', background: 'var(--emerald)', color: 'white', border: 'none', borderRadius: 'var(--r-btn)', fontWeight: 700, fontSize: 14, cursor: 'pointer', boxShadow: '0 2px 0 0 var(--emerald-dark)' }}>
                        <Icons.Plus size={18} /> Add Project
                    </button>
                </div>
            </div>

            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {projects.map((p, i) => {
                    const [bgC, textC] = statusStyle(p.status);
                    const barColor = p.status === 'On Track' || p.status === 'Completed' ? 'var(--emerald)' : p.status === 'At Risk' ? 'var(--warning)' : p.status === 'Stalled' ? 'var(--danger)' : 'var(--info)';
                    const isOpen = expanded === p.id;
                    return (
                        <div key={p.id} className={`card animate-in animate-in-${Math.min(i + 1, 5)}`} style={{ overflow: 'hidden', padding: 0 }}>
                            <div style={{ padding: '16px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                                    <div>
                                        <h3 style={{ fontWeight: 800, fontSize: 16, color: 'var(--navy)', margin: '0 0 4px' }}>{p.name}</h3>
                                        <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>🏗 {p.contractor}</span>
                                    </div>
                                    <span style={{ background: bgC, color: textC, padding: '4px 12px', borderRadius: 999, fontSize: 11, fontWeight: 700, letterSpacing: '.04em', textTransform: 'uppercase', flexShrink: 0, marginLeft: 8 }}>
                                        {p.status}
                                    </span>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8 }}>
                                    <span>Budget: ₹{p.budget.toLocaleString('en-IN')}</span>
                                    <span>Spent: ₹{p.spent.toLocaleString('en-IN')}</span>
                                </div>

                                <div style={{ height: 10, background: 'var(--bg)', borderRadius: 5, overflow: 'hidden', marginBottom: 4 }}>
                                    <div style={{ height: '100%', width: `${p.progress}%`, background: barColor, borderRadius: 5, transition: 'width .5s' }}></div>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>
                                    <span>{p.progress}% complete</span>
                                    {p.deadline && <span>📅 Due {p.deadline}</span>}
                                </div>
                            </div>

                            <button onClick={() => setExpanded(isOpen ? null : p.id)}
                                style={{ width: '100%', background: 'var(--bg)', border: 'none', borderTop: '1px solid var(--border)', padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', fontWeight: 700, fontSize: 13, color: 'var(--navy)' }}>
                                Actions &amp; Details
                                <Icons.ChevronDown size={16} style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform .2s' }} />
                            </button>

                            {isOpen && (
                                <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 8 }}>
                                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                                        <select
                                            value={p.status}
                                            onChange={e => setProjects(ps => ps.map(x => x.id === p.id ? { ...x, status: e.target.value } : x))}
                                            style={{ padding: '8px 12px', borderRadius: 'var(--r-btn)', border: '1.5px solid var(--border)', fontWeight: 700, fontSize: 13, background: 'white', cursor: 'pointer', color: 'var(--navy)' }}>
                                            {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                                        </select>
                                        <button style={{ padding: '8px 14px', borderRadius: 'var(--r-btn)', border: '1.5px solid var(--border)', background: 'white', fontWeight: 700, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, color: 'var(--navy)' }}>
                                            <Icons.FileText size={14} /> View Docs ({p.docs})
                                        </button>
                                        <button style={{ padding: '8px 14px', borderRadius: 'var(--r-btn)', border: '1.5px solid var(--border)', background: 'white', fontWeight: 700, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, color: 'var(--navy)' }}>
                                            <Icons.Upload size={14} /> Upload Photo
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Add Project Modal */}
            {addOpen && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.5)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'flex-end', zIndex: 'var(--z-modal)' }}
                    onClick={() => setAddOpen(false)}>
                    <div style={{ background: 'white', borderRadius: '20px 20px 0 0', width: '100%', padding: '24px 20px 40px' }}
                        onClick={e => e.stopPropagation()}>
                        <h2 style={{ fontWeight: 800, fontSize: 18, color: 'var(--navy)', marginBottom: 20 }}>New Project</h2>
                        <form onSubmit={addProject} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                            <div className="form-group"><label className="form-label">Project Name *</label>
                                <input className="form-input" value={newP.name} onChange={e => setNewP(p => ({ ...p, name: e.target.value }))} placeholder="e.g. Road Repair Phase 3" autoFocus /></div>
                            <div className="form-group"><label className="form-label">Budget (₹) *</label>
                                <input className="form-input" type="number" value={newP.budget} onChange={e => setNewP(p => ({ ...p, budget: e.target.value }))} placeholder="500000" /></div>
                            <div className="form-group"><label className="form-label">Contractor</label>
                                <input className="form-input" value={newP.contractor} onChange={e => setNewP(p => ({ ...p, contractor: e.target.value }))} placeholder="Contractor name" /></div>
                            <div className="form-group"><label className="form-label">Deadline</label>
                                <input className="form-input" type="date" value={newP.deadline} onChange={e => setNewP(p => ({ ...p, deadline: e.target.value }))} /></div>
                            <button type="submit" className="btn btn-emerald btn-block">Create Project</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
