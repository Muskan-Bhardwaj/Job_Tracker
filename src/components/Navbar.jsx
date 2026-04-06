import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaBars, FaTimes, FaChartLine, FaFolderOpen, FaPlusCircle, FaBookmark, FaClipboardList } from 'react-icons/fa';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: FaChartLine },
  { path: '/applications', label: 'Applications', icon: FaFolderOpen },
  { path: '/bookmarks', label: 'Bookmarks', icon: FaBookmark },
  { path: '/applications/new', label: 'Add Job', icon: FaPlusCircle },
  { path: '/analytics', label: 'Analytics', icon: FaClipboardList },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <div>
          <p className="navbar-logo-label">Smart Job Tracker</p>
          <p className="navbar-subtitle">Keep every opportunity in view</p>
        </div>
        <button
          type="button"
          className="navbar-toggle"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      <nav className={`navbar-links ${isOpen ? 'open' : ''}`}>
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `navbar-link${isActive ? ' active' : ''}`
            }
            onClick={() => setIsOpen(false)}
          >
            <Icon size={16} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
