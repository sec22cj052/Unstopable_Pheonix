
import React from 'react';

export function Input({ label, error, className, ...props }) {
    return (
        <div className={`flex flex-col gap-1 ${className || ''}`}>
            {label && <label className="text-sm font-semibold text-[var(--navy)] uppercase tracking-wider">{label}</label>}
            <input
                className={`
          w-full px-4 py-3 rounded-[var(--r-btn)] border border-[var(--border)]
          font-[var(--font-body)] text-base text-[var(--navy)] bg-white
          focus:outline-none focus:border-[var(--navy)] focus:ring-2 focus:ring-[var(--navy)]/10
          disabled:bg-slate-50 disabled:text-slate-400
          ${error ? 'border-[var(--danger)] focus:border-[var(--danger)] focus:ring-[var(--danger)]/10' : ''}
        `}
                {...props}
            />
            {error && <span className="text-xs text-[var(--danger)] font-medium">{error}</span>}
        </div>
    );
}

export function Select({ label, error, children, className, ...props }) {
    return (
        <div className={`flex flex-col gap-1 ${className || ''}`}>
            {label && <label className="text-sm font-semibold text-[var(--navy)] uppercase tracking-wider">{label}</label>}
            <div className="relative">
                <select
                    className={`
              w-full px-4 py-3 rounded-[var(--r-btn)] border border-[var(--border)]
              font-[var(--font-body)] text-base text-[var(--navy)] bg-white appearance-none
              focus:outline-none focus:border-[var(--navy)] focus:ring-2 focus:ring-[var(--navy)]/10
              ${error ? 'border-[var(--danger)]' : ''}
            `}
                    {...props}
                >
                    {children}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-muted)]">
                    ▼
                </div>
            </div>
            {error && <span className="text-xs text-[var(--danger)] font-medium">{error}</span>}
        </div>
    );
}
