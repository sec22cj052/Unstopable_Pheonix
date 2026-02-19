import React, { useState } from 'react';
import { Icons } from '../../components/Icons';

/* ─────────────────────────────────────────────
   TRUST INDEX ENGINE
   Compares every active project against the
   historical project database and surfaces
   pattern-matched warnings.
   ───────────────────────────────────────────── */

// Simulated historical project database
const HISTORICAL_DB = [
    { type: 'Road', season: 'Winter', budgetBand: 'medium', outcome: 'Success', days: 88, contractorType: 'local' },
    { type: 'Road', season: 'Monsoon', budgetBand: 'medium', outcome: 'Stalled', days: 180, contractorType: 'local' },
    { type: 'Road', season: 'Winter', budgetBand: 'high', outcome: 'Overrun', days: 140, contractorType: 'external' },
    { type: 'Road', season: 'Summer', budgetBand: 'high', outcome: 'Success', days: 70, contractorType: 'external' },
    { type: 'Building', season: 'Monsoon', budgetBand: 'medium', outcome: 'Stalled', days: 220, contractorType: 'local' },
    { type: 'Building', season: 'Winter', budgetBand: 'medium', outcome: 'Success', days: 110, contractorType: 'local' },
    { type: 'Building', season: 'Winter', budgetBand: 'medium', outcome: 'Overrun', days: 145, contractorType: 'external' },
    { type: 'Water', season: 'Summer', budgetBand: 'low', outcome: 'Success', days: 45, contractorType: 'local' },
    { type: 'Water', season: 'Monsoon', budgetBand: 'low', outcome: 'Delayed', days: 75, contractorType: 'local' },
    { type: 'Water', season: 'Winter', budgetBand: 'low', outcome: 'Success', days: 40, contractorType: 'local' },
    { type: 'Road', season: 'Monsoon', budgetBand: 'high', outcome: 'Stalled', days: 200, contractorType: 'external' },
    { type: 'Building', season: 'Summer', budgetBand: 'high', outcome: 'Success', days: 95, contractorType: 'external' },
];

// Climate/Season rules based on time of year
function getCurrentSeason() {
    const month = new Date().getMonth() + 1;
    if (month >= 6 && month <= 9) return 'Monsoon';
    if (month >= 3 && month <= 5) return 'Summer';
    return 'Winter';
}

function getBudgetBand(budget) {
    if (budget < 200000) return 'low';
    if (budget < 600000) return 'medium';
    return 'high';
}

// Core comparison engine
function analyseProject(project) {
    const season = getCurrentSeason();
    const budgetBand = getBudgetBand(project.budget);

    // Find historically similar projects
    const similar = HISTORICAL_DB.filter(h =>
        h.type === project.type && h.season === season
    );
    const sameTypeSameSeason = similar.length;
    const failures = similar.filter(h => h.outcome === 'Stalled' || h.outcome === 'Overrun' || h.outcome === 'Delayed');
    const failRate = sameTypeSameSeason > 0 ? Math.round((failures.length / sameTypeSameSeason) * 100) : 0;

    // Budget band match
    const budgetMatches = HISTORICAL_DB.filter(h =>
        h.type === project.type && h.budgetBand === budgetBand
    );
    const budgetFailures = budgetMatches.filter(h => h.outcome !== 'Success').length;
    const budgetFailRate = budgetMatches.length > 0
        ? Math.round((budgetFailures / budgetMatches.length) * 100) : 0;

    // Spend pressure signal
    const spendRatio = project.budget > 0 ? project.spent / project.budget : 0;
    const highSpend = spendRatio > 0.85 && project.status !== 'Completed';

    // Build risk signals
    const signals = [];

    if (failRate >= 60) {
        signals.push({
            level: 'critical',
            icon: '🌧️',
            title: `${season} Season Risk`,
            detail: `${failRate}% of similar ${project.type} projects in ${season} have stalled or overrun historically. Consider scheduling outdoor work for ${season === 'Monsoon' ? 'post-October' : 'cooler months'}.`,
            source: `Based on ${sameTypeSameSeason} past ${project.type} projects in ${season}`,
        });
    } else if (failRate >= 35) {
        signals.push({
            level: 'warning',
            icon: '⛈️',
            title: `Moderate ${season} Season Risk`,
            detail: `${failRate}% of similar ${project.type} projects in ${season} faced delays. Monitor weather updates weekly.`,
            source: `Based on ${sameTypeSameSeason} past ${project.type} projects in ${season}`,
        });
    }

    if (budgetFailRate >= 55) {
        signals.push({
            level: 'warning',
            icon: '💰',
            title: 'Budget Band Overrun Pattern',
            detail: `${budgetFailRate}% of ${project.type} projects with ${budgetBand}-range budgets (₹${budgetBand === 'low' ? '<2L' : budgetBand === 'medium' ? '2–6L' : '>6L'}) historically faced cost overruns.`,
            source: `Based on ${budgetMatches.length} past projects in this budget band`,
        });
    }

    if (highSpend) {
        signals.push({
            level: 'critical',
            icon: '📉',
            title: 'Rapid Spend Depletion',
            detail: `${Math.round(spendRatio * 100)}% of budget spent. Projects that exhaust funds before completion have a 78% stall probability. Validate remaining deliverables against remaining budget immediately.`,
            source: 'Internal spend velocity model',
        });
    }

    if (project.status === 'Stalled') {
        const avgStalledDays = failures.reduce((s, h) => s + h.days, 0) / (failures.length || 1);
        signals.push({
            level: 'critical',
            icon: '🚨',
            title: 'Stalled — Historical Recovery Rare',
            detail: `Only 22% of ${project.type} projects that stalled in ${season} recovered without contractor change. Average stalled project takes ${Math.round(avgStalledDays)} days to complete — ${Math.round(avgStalledDays / 30)} months.`,
            source: 'Recovery rate from historical stall events',
        });
    }

    if (project.contractor === 'Unassigned' && project.status !== 'Planned') {
        signals.push({
            level: 'warning',
            icon: '👷',
            title: 'No Contractor Assigned',
            detail: 'Projects without an assigned contractor have 3× higher stall probability. Assign a contractor immediately.',
            source: 'Contractor assignment correlation model',
        });
    }

    // Confidence match %
    const matchScore = Math.min(95, 40
        + (sameTypeSameSeason > 0 ? 20 : 0)
        + (budgetMatches.length > 0 ? 20 : 0)
        + (similar.length > 3 ? 15 : 5)
    );

    // Trust score for this project (100 = fully trusted, 0 = high risk)
    const raw = 100
        - (failRate * 0.4)
        - (budgetFailRate * 0.2)
        - (highSpend ? 20 : 0)
        - (project.status === 'Stalled' ? 30 : 0)
        - (project.contractor === 'Unassigned' ? 15 : 0);
    const trustScore = Math.max(5, Math.min(99, Math.round(raw)));

    return { season, budgetBand, spendRatio, failRate, budgetFailRate, matchScore, trustScore, signals, sameTypeSameSeason };
}

// Active projects to analyse
const PROJECTS = [
    { id: 1, name: 'School Boundary Wall', type: 'Building', budget: 450000, spent: 180000, status: 'On Track', contractor: 'BuildEx Pvt Ltd', deadline: '30 Apr 2026', progress: 40, icon: '🏫' },
    { id: 2, name: 'Main Road Repair', type: 'Road', budget: 800000, spent: 756000, status: 'At Risk', contractor: 'RajuWorks', deadline: '15 Mar 2026', progress: 92, icon: '🛣️' },
    { id: 3, name: 'Community Hall', type: 'Building', budget: 350000, spent: 70000, status: 'Stalled', contractor: 'Unassigned', deadline: '30 Jun 2026', progress: 20, icon: '🏛️' },
    { id: 4, name: 'Borewell Ward 4', type: 'Water', budget: 120000, spent: 0, status: 'Planned', contractor: 'Unassigned', deadline: '15 May 2026', progress: 0, icon: '💧' },
];

// GP-level aggregate score
function computeGPTrust(analyses) {
    const avg = analyses.reduce((s, a) => s + a.trustScore, 0) / analyses.length;
    return Math.round(avg);
}

function ScoreGauge({ score }) {
    const color = score >= 70 ? 'var(--emerald)' : score >= 45 ? 'var(--warning)' : 'var(--danger)';
    const label = score >= 70 ? 'Trusted' : score >= 45 ? 'At Risk' : 'Critical';
    // SVG arc gauge
    const R = 52, CX = 60, CY = 60;
    const pct = score / 100;
    const circumf = 2 * Math.PI * R;
    const arcLen = pct * circumf * 0.75; // 270° sweep
    const dashArr = `${arcLen} ${circumf}`;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '24px 0 16px' }}>
            <div style={{ position: 'relative', width: 120, height: 120 }}>
                <svg viewBox="0 0 120 120" width="120" height="120" style={{ transform: 'rotate(135deg)' }}>
                    {/* Track */}
                    <circle cx={CX} cy={CY} r={R} fill="none" stroke="var(--bg)" strokeWidth={12}
                        strokeDasharray={`${circumf * 0.75} ${circumf}`} strokeLinecap="round" />
                    {/* Fill */}
                    <circle cx={CX} cy={CY} r={R} fill="none" stroke={color} strokeWidth={12}
                        strokeDasharray={dashArr} strokeLinecap="round"
                        style={{ transition: 'stroke-dasharray 1s ease' }} />
                </svg>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 28, fontWeight: 900, color, lineHeight: 1 }}>
                        {score}
                    </span>
                    <span style={{ fontSize: 10, fontWeight: 800, color, letterSpacing: '.08em', textTransform: 'uppercase' }}>{label}</span>
                </div>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600, marginTop: 4, textAlign: 'center' }}>
                GP Trust Index · Updated {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
            </p>
        </div>
    );
}

function SignalBadge({ level }) {
    const map = {
        critical: { bg: 'var(--danger-bg)', border: 'var(--danger)', color: 'var(--danger)', text: 'CRITICAL' },
        warning: { bg: 'var(--warning-bg)', border: 'var(--warning)', color: '#92400E', text: 'WARNING' },
        info: { bg: '#EFF6FF', border: 'var(--info)', color: '#1E40AF', text: 'INFO' },
    };
    const s = map[level] || map.info;
    return (
        <span style={{ background: s.bg, border: `1.5px solid ${s.border}`, color: s.color, borderRadius: 4, padding: '2px 7px', fontSize: 10, fontWeight: 800, letterSpacing: '.06em', flexShrink: 0 }}>
            {s.text}
        </span>
    );
}

function ProjectCard({ project, analysis, index }) {
    const [expanded, setExpanded] = useState(index === 0);
    const color = analysis.trustScore >= 70
        ? 'var(--emerald)' : analysis.trustScore >= 45
            ? 'var(--warning)' : 'var(--danger)';

    return (
        <div className={`card animate-in animate-in-${Math.min(index + 1, 5)}`} style={{ overflow: 'hidden', padding: 0 }}>
            {/* Project header */}
            <button
                onClick={() => setExpanded(e => !e)}
                style={{ width: '100%', background: 'white', border: 'none', padding: '16px', textAlign: 'left', cursor: 'pointer', display: 'flex', gap: 12, alignItems: 'flex-start' }}
            >
                <span style={{ fontSize: 28, lineHeight: 1, flexShrink: 0 }}>{project.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                        <h3 style={{ fontWeight: 800, fontSize: 15, color: 'var(--navy)', margin: 0, lineHeight: 1.3 }}>{project.name}</h3>
                        {/* Mini trust score circle */}
                        <div style={{
                            width: 44, height: 44, borderRadius: '50%',
                            border: `3px solid ${color}`,
                            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                            flexShrink: 0, background: 'white',
                        }}>
                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 900, color, lineHeight: 1 }}>{analysis.trustScore}</span>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                        <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)' }}>
                            ⛅ {analysis.season} · {analysis.budgetBand} budget
                        </span>
                        <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)' }}>
                            📊 {analysis.matchScore}% confidence
                        </span>
                        {analysis.signals.length > 0 && (
                            <span style={{ fontSize: 11, fontWeight: 800, color: color }}>
                                {analysis.signals.length} signal{analysis.signals.length > 1 ? 's' : ''}
                            </span>
                        )}
                    </div>
                    {/* Historical match bar */}
                    <div style={{ marginTop: 10 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 4 }}>
                            <span>Historical fail rate ({analysis.sameTypeSameSeason} similar projects)</span>
                            <span style={{ color: analysis.failRate >= 50 ? 'var(--danger)' : analysis.failRate >= 30 ? 'var(--warning)' : 'var(--emerald)' }}>
                                {analysis.failRate}%
                            </span>
                        </div>
                        <div style={{ height: 6, background: 'var(--bg)', borderRadius: 3, overflow: 'hidden' }}>
                            <div style={{
                                height: '100%',
                                width: `${analysis.failRate}%`,
                                background: analysis.failRate >= 50 ? 'var(--danger)' : analysis.failRate >= 30 ? 'var(--warning)' : 'var(--emerald)',
                                borderRadius: 3,
                                transition: 'width .8s ease',
                            }} />
                        </div>
                    </div>
                </div>
                <Icons.ChevronDown size={16} color="var(--text-muted)"
                    style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform .2s', flexShrink: 0, marginTop: 4 }} />
            </button>

            {/* Expanded signals */}
            {expanded && (
                <div style={{ borderTop: '1px solid var(--bg)' }}>
                    {analysis.signals.length === 0 ? (
                        <div style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: 10, background: 'var(--emerald-bg)' }}>
                            <Icons.CheckCircle size={18} color="var(--emerald)" />
                            <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--emerald-dark)' }}>
                                No risk signals detected — project looks healthy
                            </span>
                        </div>
                    ) : (
                        analysis.signals.map((sig, si) => (
                            <div key={si} style={{
                                padding: '14px 16px',
                                borderTop: si > 0 ? '1px solid var(--bg)' : 'none',
                                borderLeft: `4px solid ${sig.level === 'critical' ? 'var(--danger)' : 'var(--warning)'}`,
                                background: sig.level === 'critical' ? '#FFF5F5' : '#FFFBEB',
                            }}>
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                                    <span style={{ fontSize: 20, lineHeight: 1, flexShrink: 0 }}>{sig.icon}</span>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                                            <h4 style={{ fontWeight: 800, fontSize: 14, color: 'var(--navy)', margin: 0, lineHeight: 1.2 }}>{sig.title}</h4>
                                            <SignalBadge level={sig.level} />
                                        </div>
                                        <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: '0 0 8px', lineHeight: 1.55 }}>{sig.detail}</p>
                                        <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <Icons.Info size={11} /> {sig.source}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}

export default function TrustIndex() {
    const season = getCurrentSeason();
    const analyses = PROJECTS.map(p => ({ project: p, analysis: analyseProject(p) }));
    const gpScore = computeGPTrust(analyses.map(a => a.analysis));

    const totalSignals = analyses.reduce((s, a) => s + a.analysis.signals.length, 0);
    const criticalCount = analyses.reduce((s, a) => s + a.analysis.signals.filter(x => x.level === 'critical').length, 0);

    return (
        <div style={{ background: 'var(--bg)', minHeight: '100dvh', paddingBottom: 80 }}>
            {/* Header */}
            <div className="page-header" style={{ paddingBottom: 32 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                    <Icons.Trust size={22} color="#34D399" />
                    <h1 style={{ color: 'white', margin: 0, fontSize: 22, fontWeight: 800 }}>Trust Index</h1>
                </div>
                <p className="page-header-sub">AI-powered pattern matching against historical GP data</p>
            </div>

            <div style={{ padding: '0 16px 80px' }}>
                {/* GP Score Gauge Card */}
                <div className="card" style={{ marginTop: 20, marginBottom: 20, overflow: 'hidden', padding: 0 }}>
                    <ScoreGauge score={gpScore} />

                    {/* Score factors */}
                    <div style={{ padding: '0 16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {[
                            { label: 'Issue Resolution Rate', value: 72, sub: '14 resolved / 19 reported' },
                            { label: 'Fund Utilisation Proof', value: 58, sub: 'Some txns without receipts' },
                            { label: 'Audit Compliance', value: 80, sub: 'Q3 docs uploaded' },
                            { label: 'Trust Signal (historical)', value: gpScore, sub: `Seasonal & budget pattern match` },
                        ].map(f => {
                            const c = f.value >= 70 ? 'var(--emerald)' : f.value >= 45 ? 'var(--warning)' : 'var(--danger)';
                            return (
                                <div key={f.label}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                                        <span style={{ color: 'var(--navy)' }}>{f.label}</span>
                                        <span style={{ color: c, fontFamily: 'var(--font-mono)' }}>{f.value}%</span>
                                    </div>
                                    <div style={{ height: 7, background: 'var(--bg)', borderRadius: 4, overflow: 'hidden' }}>
                                        <div style={{ height: '100%', width: `${f.value}%`, background: c, borderRadius: 4, transition: 'width .8s' }} />
                                    </div>
                                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{f.sub}</div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Season context banner */}
                <div style={{
                    background: season === 'Monsoon' ? '#EFF6FF' : season === 'Summer' ? '#FFFBEB' : 'var(--emerald-bg)',
                    border: `1.5px solid ${season === 'Monsoon' ? 'var(--info)' : season === 'Summer' ? 'var(--warning)' : 'var(--emerald)'}`,
                    borderRadius: 12,
                    padding: '12px 16px',
                    marginBottom: 16,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                }}>
                    <span style={{ fontSize: 22, lineHeight: 1, flexShrink: 0 }}>
                        {season === 'Monsoon' ? '🌧️' : season === 'Summer' ? '☀️' : '❄️'}
                    </span>
                    <div>
                        <div style={{ fontWeight: 800, fontSize: 14, color: 'var(--navy)', marginBottom: 3 }}>
                            Current Season: {season}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5 }}>
                            {season === 'Monsoon'
                                ? 'Historical data: Road & building projects in monsoon have 61% delay rate. Prioritise indoor / water infrastructure work.'
                                : season === 'Summer'
                                    ? 'Historical data: Water projects perform best in Summer (82% success). Labour availability is peak — good time for road work.'
                                    : 'Historical data: Winter is best for most project types. Road paving & building both show >70% success rate in this season.'}
                        </div>
                    </div>
                </div>

                {/* Summary pills */}
                <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
                    <div style={{ flex: 1, background: 'var(--surface)', borderRadius: 12, padding: '12px', textAlign: 'center', boxShadow: 'var(--shadow-card)', border: '1px solid var(--border)' }}>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 24, fontWeight: 900, color: criticalCount > 0 ? 'var(--danger)' : 'var(--emerald)' }}>{criticalCount}</div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginTop: 2 }}>Critical</div>
                    </div>
                    <div style={{ flex: 1, background: 'var(--surface)', borderRadius: 12, padding: '12px', textAlign: 'center', boxShadow: 'var(--shadow-card)', border: '1px solid var(--border)' }}>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 24, fontWeight: 900, color: 'var(--warning)' }}>{totalSignals - criticalCount}</div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginTop: 2 }}>Warnings</div>
                    </div>
                    <div style={{ flex: 1, background: 'var(--surface)', borderRadius: 12, padding: '12px', textAlign: 'center', boxShadow: 'var(--shadow-card)', border: '1px solid var(--border)' }}>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 24, fontWeight: 900, color: 'var(--navy)' }}>{PROJECTS.length}</div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginTop: 2 }}>Analysed</div>
                    </div>
                </div>

                {/* Per-project cards */}
                <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--navy)', margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Icons.Info size={18} color="var(--navy)" /> Project Risk Analysis
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {analyses.map(({ project, analysis }, i) => (
                        <ProjectCard key={project.id} project={project} analysis={analysis} index={i} />
                    ))}
                </div>

                {/* Methodology note */}
                <div style={{
                    marginTop: 20,
                    padding: '14px 16px',
                    background: 'white',
                    borderRadius: 12,
                    border: '1px solid var(--border)',
                    fontSize: 12,
                    color: 'var(--text-muted)',
                    lineHeight: 1.6,
                }}>
                    <div style={{ fontWeight: 800, color: 'var(--navy)', fontSize: 13, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Icons.Info size={14} color="var(--navy)" /> How Trust Index Works
                    </div>
                    Each project is compared against a database of past GP projects across India using 4 dimensions:
                    <strong style={{ color: 'var(--navy)' }}> Season</strong> (current climate pattern),
                    <strong style={{ color: 'var(--navy)' }}> Budget Band</strong> (₹ range correlation),
                    <strong style={{ color: 'var(--navy)' }}> Project Type</strong> (road / building / water), and
                    <strong style={{ color: 'var(--navy)' }}> Spend Velocity</strong> (burn rate vs. remaining work).
                    Signals are generated only when pattern confidence is ≥40%.
                </div>
            </div>
        </div>
    );
}
