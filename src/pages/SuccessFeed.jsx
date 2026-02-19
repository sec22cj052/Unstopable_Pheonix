import React, { useState } from 'react';
import { Icons } from '../components/Icons';

// Curated Unsplash photo IDs — specific, thematically relevant images
const STORIES = [
    {
        id: 1,
        title: 'Main Road Pothole Fixed',
        location: 'Ward 3, Near Shiv Temple',
        resolvedDate: '12 Feb 2026',
        type: 'Road',
        // Before: broken cracked road with potholes / After: smooth freshly laid asphalt road
        before: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&q=80',
        after: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&h=300&fit=crop&q=80',
        verifiedBy: 'Sarpanch Sunita Devi',
        ticketId: 'GD-0782',
        beforeFallback: 'https://picsum.photos/seed/cracked-road-dark/400/300',
        afterFallback: 'https://picsum.photos/seed/smooth-highway/400/300',
    },
    {
        id: 2,
        title: 'Streetlight Replaced',
        location: 'Ward 1, School Road',
        resolvedDate: '8 Feb 2026',
        type: 'Electric',
        // Before: dark street at night, no lighting / After: bright LED street lamp glowing
        before: 'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=400&h=300&fit=crop&q=80',
        after: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop&q=80',
        verifiedBy: 'Ward Member Priya',
        ticketId: 'GD-0651',
        beforeFallback: 'https://picsum.photos/seed/dark-night-street/400/300',
        afterFallback: 'https://picsum.photos/seed/bright-streetlight/400/300',
    },
    {
        id: 3,
        title: 'Handpump Repaired',
        location: 'Ward 2, Near Panchayat Bhavan',
        resolvedDate: '3 Feb 2026',
        type: 'Water',
        // Before: dry cracked ground, water scarcity / After: clean water flowing from pump
        before: 'https://images.unsplash.com/photo-1504309092620-4d0ec726efa4?w=400&h=300&fit=crop&q=80',
        after: 'https://images.unsplash.com/photo-1548504769-900b70ed122e?w=400&h=300&fit=crop&q=80',
        verifiedBy: 'SHG Verifier Radha',
        ticketId: 'GD-0590',
        beforeFallback: 'https://picsum.photos/seed/dry-cracked-earth/400/300',
        afterFallback: 'https://picsum.photos/seed/clean-water-flow/400/300',
    },
];

// Helper component to handle image loading with fallback
function ImageWithFallback({ src, fallbackSrc, alt, style }) {
    const [currentSrc, setCurrentSrc] = useState(src);
    const [hasError, setHasError] = useState(false);

    const handleError = () => {
        if (!hasError) {
            setCurrentSrc(fallbackSrc);
            setHasError(true);
        }
    };

    return (
        <img
            src={currentSrc}
            alt={alt}
            style={style}
            onError={handleError}
        />
    );
}

export default function SuccessFeed() {
    return (
        <div style={{ background: 'var(--bg)', minHeight: '100dvh', paddingBottom: 80 }}>
            <div className="page-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Icons.Trust size={22} color="#34D399" />
                    <h1 style={{ color: 'white', margin: 0, fontSize: 22, fontWeight: 800 }}>Village Progress</h1>
                </div>
                <p className="page-header-sub">Verified resolutions — Before &amp; After</p>
            </div>

            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                {STORIES.map((s, i) => (
                    <div key={s.id} className={`card animate-in animate-in-${Math.min(i + 1, 4)}`} style={{ overflow: 'hidden', padding: 0 }}>
                        {/* Title bar */}
                        <div style={{ padding: '16px 16px 12px', background: 'white' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div>
                                    <h3 style={{ fontWeight: 800, fontSize: 17, color: 'var(--navy)', margin: '0 0 4px' }}>{s.title}</h3>
                                    <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: 0, display: 'flex', alignItems: 'center', gap: 4 }}>
                                        <Icons.Location size={12} /> {s.location}
                                    </p>
                                </div>
                                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', background: 'var(--bg)', padding: '3px 8px', borderRadius: 4, flexShrink: 0 }}>#{s.ticketId}</span>
                            </div>
                        </div>

                        {/* Before / After Grid */}
                        <div className="before-after-grid" style={{ height: 220 }}>
                            <div style={{ position: 'relative', overflow: 'hidden', background: '#1a1a1a' }}>
                                <ImageWithFallback
                                    src={s.before}
                                    fallbackSrc={s.beforeFallback}
                                    alt="Before"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.4) brightness(0.85)' }}
                                />
                                <span className="photo-label photo-label-before">BEFORE</span>
                            </div>
                            <div style={{ position: 'relative', overflow: 'hidden', background: '#111' }}>
                                <ImageWithFallback
                                    src={s.after}
                                    fallbackSrc={s.afterFallback}
                                    alt="After"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(1.1) brightness(1.05)' }}
                                />
                                <span className="photo-label photo-label-after">AFTER</span>
                            </div>
                        </div>

                        {/* Footer */}
                        <div style={{
                            padding: '12px 16px', background: '#F8FFF9',
                            borderTop: '1px solid var(--border)',
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                <Icons.CheckCircle size={16} color="var(--emerald)" />
                                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--emerald)' }}>
                                    Verified by {s.verifiedBy}
                                </span>
                            </div>
                            <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{s.resolvedDate}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
