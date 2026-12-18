import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../app/AuthContext.jsx';

const links = [
  ['/ecosystem', 'Ecosystem'],
  ['/ventures', 'Ventures'],
  ['/solutions', 'Solutions'],
  ['/applications', 'Applications'],
  ['/about', 'About SO'],
  ['/contact', 'Contact'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const account = user ? 'Account' : 'Sign in';
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="SO Stay Original home">SO.<small>STAY ORIGINAL</small></Link>
        <nav className="nav" aria-label="Primary">
          {links.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
          <Link to="/ventures#search" aria-label="Search ventures">Search</Link>
          <NavLink to="/account">{account}</NavLink>
        </nav>
        <button className="menu-btn" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile" onClick={() => setOpen(false)}>
          {links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
          <Link to="/account">{account}</Link>
        </nav>
      )}
    </header>
  );
}
