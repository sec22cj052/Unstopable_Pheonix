
import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function Button({
    children,
    variant = 'primary',
    className,
    ...props
}) {
    const baseStyles = "font-display font-semibold text-sm px-5 py-2.5 rounded-[var(--r-btn)] transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-[var(--navy)] text-white shadow-[var(--shadow-hard)] hover:-translate-y-0.5 active:shadow-none active:translate-x-[4px] active:translate-y-[4px]",
        secondary: "bg-[var(--bg)] text-[var(--navy)] border border-[var(--navy)] hover:bg-slate-200",
        ghost: "bg-transparent text-[var(--navy)] hover:bg-[rgba(15,23,42,0.05)]",
        emerald: "bg-[var(--emerald)] text-white shadow-[var(--shadow-hard)] hover:-translate-y-0.5 active:shadow-none active:translate-x-[4px] active:translate-y-[4px]",
        danger: "bg-[var(--danger)] text-white",
    };

    // Note: Using tailwind classes mixed with CSS variables where convenient, 
    // but mostly relying on the CSS variables defined in index.css for colors.
    // The 'shadow-hard' is defined in CSS, but here we can't easily use arbitrary values with Tailwind unless configured.
    // Actually, I should use inline styles or a module for specific custom shadows if Tailwind config isn't set up for them.
    // BUT the user said "Vanilla CSS". CLI installed Tailwind?
    // I did NOT install Tailwind. I installed `clsx` and `tailwind-merge` but `postcss`/`tailwindcss` init was not done.
    // So `twMerge` might not work as expected with standard classes if Tailwind isn't running.
    // AND `create-vite` with react template does NOT include Tailwind.
    // SO I should write pure CSS or CSS modules or just `className` with my `index.css` classes.
    // The user said "Design System" in `index.css`.
    // I will use `className` constructing strings based on props, pointing to `index.css` utility classes if I add them, or just inline styles/module.
    // BETTER: I will add utility classes to `index.css` or just Use style objects?
    // The prompt's design system had `.btn-primary` etc.
    // I will define `.btn-primary`, `.btn-ghost` in `index.css` and just use those classes here.

    return (
        <button
            className={`${variant === 'primary' ? 'btn-primary' : variant === 'ghost' ? 'btn-ghost' : 'btn-secondary'} ${className || ''}`}
            {...props}
        >
            {children}
        </button>
    );
}
