
import React from 'react';

export function Card({ children, className, ...props }) {
    return (
        <div
            className={`card ${className || ''}`}
            style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--r-card)',
                padding: '24px',
                boxShadow: 'var(--shadow-card)',
                ...props.style
            }}
            {...props}
        >
            {children}
        </div>
    );
}
