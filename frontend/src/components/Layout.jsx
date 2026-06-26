import { Heart, Hotel, LayoutDashboard, LogOut, Menu, UserRound } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const navItems = [
  { to: '/search', label: 'Search' },
  { to: '/wishlist', label: 'Wishlist' },
  { to: '/dashboard', label: 'Dashboard' }
];

export default function Layout() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen dark:bg-slate-950">
      <header className="sticky top-0 z-40 border-b border-white/70 bg-white/82 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/82">
        <div className="container-page flex h-16 items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-2 text-lg font-black text-slate-950 dark:text-white">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-coral text-white"><Hotel size={21} /></span>
            Hotel Booker
          </Link>
          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-semibold ${isActive ? 'bg-coral/10 text-coral' : 'text-slate-600 hover:text-coral dark:text-slate-300'}`}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {user ? (
              <>
                <Link className="btn-soft hidden md:inline-flex" to="/dashboard"><LayoutDashboard size={16} /> {user.role}</Link>
                <button className="btn-soft h-10 w-10 px-0" onClick={logout} aria-label="Log out"><LogOut size={17} /></button>
              </>
            ) : (
              <Link className="btn-primary hidden md:inline-flex" to="/login"><UserRound size={16} /> Sign in</Link>
            )}
            <button className="btn-soft h-10 w-10 px-0 md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Open menu">
              <Menu size={18} />
            </button>
          </div>
        </div>
        {open && (
          <div className="container-page grid gap-2 pb-4 md:hidden">
            {navItems.map((item) => <Link key={item.to} className="btn-soft justify-start" to={item.to}>{item.label}</Link>)}
            <Link className="btn-soft justify-start" to="/login"><Heart size={16} /> Account</Link>
          </div>
        )}
      </header>
      <Outlet />
    </div>
  );
}
