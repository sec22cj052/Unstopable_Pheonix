import React from 'react';
import { Icons } from '../components/Icons';

const TOTAL = 1200000;
const SPENT = 581000;
const REMAIN = TOTAL - SPENT;
const USED_PC = Math.round((SPENT / TOTAL) * 100);
const REM_PC = 100 - USED_PC;

const SCHEMES = [
    { name: 'Road Works', allocated: 400000, released: 350000, spent: 290000 },
    { name: 'Water / Sanitation', allocated: 250000, released: 200000, spent: 140000 },
    { name: 'Education', allocated: 200000, released: 180000, spent: 80000 },
    { name: 'Health', allocated: 150000, released: 100000, spent: 71000 },
];

const TRANSACTIONS = [
    { id: 1, desc: 'State Govt Grant Q4 2025', amount: +200000, date: '10 Feb', type: 'credit' },
    { id: 2, desc: 'Road Material — Phase 2', amount: -45000, date: '12 Feb', type: 'debit' },
    { id: 3, desc: 'MSEDCL Electricity Repair', amount: -6500, date: '08 Feb', type: 'debit' },
    { id: 4, desc: 'School Roof Contractor Pmt', amount: -120000, date: '01 Feb', type: 'debit' },
    { id: 5, desc: 'Annual Maintenance Fund', amount: +50000, date: '28 Jan', type: 'credit' },
    { id: 6, desc: 'Handpump Parts Purchase', amount: -8500, date: '25 Jan', type: 'debit' },
];

function fmt(n) { return Math.abs(n).toLocaleString('en-IN'); }

export default function Funds() {
    return (
        <div style={{ background: 'var(--bg)', minHeight: '100dvh', paddingBottom: 80 }}>

            {/* ── Navy header with giant balance ── */}
            <div style={{ background: 'var(--navy)', padding: '24px 20px 40px', position: 'relative', overflow: 'hidden' }}>
                {/* Decorative circle */}
                <div style={{ position: 'absolute', right: -40, top: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,.04)' }}></div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <Icons.Building size={16} color="rgba(255,255,255,.6)" />
                    <span style={{ color: 'rgba(255,255,255,.6)', fontSize: 13, fontWeight: 600 }}>Nandapur GP Fund Account</span>
                </div>
                <div style={{ color: 'white', fontSize: 40, fontWeight: 800, fontFamily: 'var(--font-mono)', letterSpacing: '.02em', margin: '4px 0 2px' }}>
                    ₹ {REMAIN.toLocaleString('en-IN')}
                </div>
                <p style={{ color: 'rgba(255,255,255,.5)', fontSize: 13, marginBottom: 24 }}>Available Balance</p>

                {/* Full-width stacked bar */}
                <div className="fund-bar-track" style={{ height: 40 }}>
                    <div className="fund-bar-segment" style={{
                        background: 'var(--emerald)', width: `${REM_PC}%`
                    }}>
                        <Icons.Check size={12} color="white" strokeWidth={3} />
                        &nbsp;₹{(REMAIN / 100000).toFixed(1)}L available — {REM_PC}%
                    </div>
                    <div className="fund-bar-segment" style={{ background: 'var(--danger)', width: `${USED_PC}%`, justifyContent: 'flex-end' }}>
                        Spent {USED_PC}%
                    </div>
                </div>

                {/* Sub-stats */}
                <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
                    {[
                        { label: 'Total Sanctioned', val: `₹${(TOTAL / 100000).toFixed(1)}L` },
                        { label: 'Spent (YTD)', val: `₹${(SPENT / 100000).toFixed(1)}L`, hi: 'var(--danger)' },
                        { label: 'Utilisation', val: `${USED_PC}%` },
                    ].map(s => (
                        <div key={s.label} style={{ flex: 1, background: 'rgba(255,255,255,.08)', borderRadius: 8, padding: '10px 10px' }}>
                            <div style={{ fontSize: 16, fontWeight: 800, color: s.hi || 'white', fontFamily: 'var(--font-mono)' }}>{s.val}</div>
                            <div style={{ fontSize: 10, color: 'rgba(255,255,255,.45)', marginTop: 2, fontWeight: 600 }}>{s.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Pull-up card */}
            <div style={{ background: 'var(--bg)', borderRadius: '20px 20px 0 0', marginTop: -16, padding: '20px 16px 0', position: 'relative' }}>

                {/* ── Scheme-wise breakdown ── */}
                <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--navy)', marginBottom: 12 }}>Scheme-wise Breakdown</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
                    {SCHEMES.map(sc => {
                        const pct = Math.round((sc.spent / sc.allocated) * 100);
                        return (
                            <div key={sc.name} className="card" style={{ padding: '14px 16px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--navy)' }}>{sc.name}</span>
                                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: 'var(--text-muted)' }}>
                                        ₹{fmt(sc.spent)} / ₹{fmt(sc.allocated)}
                                    </span>
                                </div>
                                <div style={{ height: 8, background: 'var(--bg)', borderRadius: 4, overflow: 'hidden' }}>
                                    <div style={{ height: '100%', width: `${pct}%`, background: pct > 90 ? 'var(--danger)' : 'var(--emerald)', borderRadius: 4, transition: 'width .5s' }}></div>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>
                                    <span>Spent {pct}%</span>
                                    <span>Released: ₹{fmt(sc.released)}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* ── Transactions ── */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--navy)', margin: 0 }}>Transactions</h2>
                    <button style={{ background: 'none', border: '1.5px solid var(--border)', borderRadius: 6, padding: '4px 12px', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Icons.Download size={14} /> Export
                    </button>
                </div>

                <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 16 }}>
                    {TRANSACTIONS.map((t, i) => (
                        <div key={t.id} className="txn-row" style={{ borderBottom: i < TRANSACTIONS.length - 1 ? '1px solid var(--border)' : 'none' }}>
                            <div className="txn-icon" style={{ background: t.type === 'credit' ? 'var(--emerald-bg)' : 'var(--danger-bg)' }}>
                                {t.type === 'credit'
                                    ? <Icons.ArrowRight size={20} color="var(--emerald)" />
                                    : <Icons.ArrowLeft size={20} color="var(--danger)" />
                                }
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--navy)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.desc}</div>
                                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, marginTop: 2 }}>{t.date}</div>
                            </div>
                            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: 16, color: t.type === 'credit' ? 'var(--emerald)' : 'var(--danger)', flexShrink: 0 }}>
                                {t.type === 'credit' ? '+' : '−'} ₹{fmt(t.amount)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div >
    );
}
