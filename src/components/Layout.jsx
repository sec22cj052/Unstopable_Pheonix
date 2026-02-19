import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Icons } from './Icons';

/* ── Nav configs ── */
const CITIZEN_NAV = [
    { to: '/app', label: 'Home', icon: Icons.Home, end: true },
    { to: '/app/issues', label: 'Issues', icon: Icons.Alert },
    { to: '/app/village', label: 'Village', icon: Icons.Trust },
    { to: '/app/funds', label: 'Funds', icon: Icons.Rupee },
    { to: '/app/profile', label: 'Profile', icon: Icons.Profile },
];

const SARPANCH_NAV = [
    { to: '/sarpanch', label: 'Dashboard', icon: Icons.Dashboard, end: true },
    { to: '/sarpanch/projects', label: 'Projects', icon: Icons.Projects },
    { to: '/sarpanch/issues', label: 'Issues', icon: Icons.Alert },
    { to: '/sarpanch/trust', label: 'Trust', icon: Icons.Trust },
    { to: '/sarpanch/profile', label: 'Profile', icon: Icons.Profile },
];

export default function Layout() {
    const { user, logout } = useAuth();
    const location = useLocation();
    const isSarpanch = user?.role === 'sarpanch';
    const navItems = isSarpanch ? SARPANCH_NAV : CITIZEN_NAV;
    const isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;

    const [online, setOnline] = React.useState(isOnline);
    React.useEffect(() => {
        const on = () => setOnline(true);
        const off = () => setOnline(false);
        window.addEventListener('online', on);
        window.addEventListener('offline', off);
        return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
    }, []);

    return (
        <div className="app-shell">
            {/* ── SIDEBAR (tablet/desktop only) ── */}
            <aside className="sidebar">
                <div className="sidebar-brand">
                    <div className="sidebar-brand-icon" aria-hidden>🏛️</div>
                    <div className="sidebar-brand-text">
                        GramDrishti
                        <span>{user?.gpName || 'Nandapur GP'}</span>
                    </div>
                </div>

                <nav className="sidebar-nav" aria-label="Main navigation">
                    {navItems.map(({ to, label, icon: Icon, end }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={end}
                            className={({ isActive }) => isActive ? 'active' : ''}
                        >
                            <Icon size={20} aria-hidden />
                            <span className="nav-label">{label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar-user">
                    <div className="sidebar-avatar">{user?.avatar || user?.name?.[0] || '?'}</div>
                    <div className="sidebar-brand-text" style={{ flex: 1, minWidth: 0 }}>
                        {user?.name}
                        <span style={{ opacity: .5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'block' }}>
                            {isSarpanch ? 'Sarpanch' : user?.ward}
                        </span>
                    </div>
                </div>
            </aside>

            {/* ── MAIN AREA ── */}
            <div className="main-content">
                {/* Offline Banner */}
                {!online && (
                    <div className="offline-banner" role="alert">
                        <Icons.WifiOff size={16} aria-hidden />
                        Offline — Reports will sync when you reconnect
                    </div>
                )}

                <Outlet />
            </div>

            {/* ── BOTTOM NAV (mobile) ── */}
            <nav className="bottom-nav" aria-label="Mobile navigation">
                {navItems.map(({ to, label, icon: Icon, end }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={end}
                        aria-label={label}
                        className={({ isActive }) => isActive ? 'active' : ''}
                    >
                        <Icon size={22} aria-hidden />
                        {label}
                    </NavLink>
                ))}
            </nav>
        </div>
    );
}
