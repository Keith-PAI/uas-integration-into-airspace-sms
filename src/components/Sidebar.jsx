import { useState } from 'react';
import '../styles/Sidebar.css';

const navItems = [
  { id: 'hero', label: 'Overview' },
  { id: 'pillars', label: 'SMS Pillars' },
  { id: 'hazards', label: 'Hazard Taxonomy' },
  { id: 'matrix', label: 'Risk Matrix' },
  { id: 'checklist', label: 'SMS Gap Checklist' },
  { id: 'regulations', label: 'Regulatory Reference' },
  { id: 'glossary', label: 'Glossary' },
];

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  return (
    <>
      <button
        className="hamburger"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle navigation"
      >
        <span className={`hamburger-icon ${mobileOpen ? 'open' : ''}`}>
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>

      {mobileOpen && <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />}

      <nav className={`sidebar ${mobileOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar-brand">
          <a href="https://paiconsulting.com" target="_blank" rel="noopener noreferrer">
            <span className="brand-pai">PAI</span> Consulting
          </a>
        </div>
        <ul className="sidebar-nav">
          {navItems.map((item) => (
            <li key={item.id}>
              <button onClick={() => handleClick(item.id)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="sidebar-footer">
          <a href="https://paiconsulting.com" target="_blank" rel="noopener noreferrer">
            paiconsulting.com
          </a>
        </div>
      </nav>
    </>
  );
}
