import { NavLink } from 'react-router-dom';
import { ASSETS, NAV_LINKS } from '../../data/content';
import { useApp } from '../../context/AppContext';
import { APP_VERSION } from '../../data/version';
import './Navbar.css';

export default function Navbar() {
  const { navOpen, scrolled, toggleNav, closeNav } = useApp();

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${navOpen ? 'navbar--open' : ''}`}>
      <div className="navbar__bar">
        <NavLink to="/" className="navbar__brand" onClick={closeNav} aria-label="Profit To Purpose home">
          <img src={ASSETS.logo} alt="" className="navbar__logo" width={58} height={58} />
          <span className="brand-split navbar__name">
            <span className="profit">Profit</span>{' '}
            <span className="purpose">To Purpose</span>
          </span>
        </NavLink>

        <nav className="navbar__desktop" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => `navbar__link${isActive ? ' is-active' : ''}`}
              end={link.path === '/'}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button
          className={`navbar__toggle${navOpen ? ' is-open' : ''}`}
          type="button"
          aria-expanded={navOpen}
          aria-controls="mobile-nav"
          aria-label={navOpen ? 'Close menu' : 'Open menu'}
          onClick={toggleNav}
        >
          <span className="navbar__burger" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`navbar__mobile${navOpen ? ' is-open' : ''}`}
        aria-hidden={!navOpen}
      >
        <nav aria-label="Mobile">
          {NAV_LINKS.map((link, index) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => `navbar__mobile-link${isActive ? ' is-active' : ''}`}
              style={{ '--i': index }}
              end={link.path === '/'}
              tabIndex={navOpen ? 0 : -1}
              onClick={closeNav}
            >
              <span className="navbar__mobile-index">{String(index + 1).padStart(2, '0')}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <p className={`navbar__version${navOpen ? ' is-visible' : ''}`} aria-label={`App version ${APP_VERSION}`}>
          <span className="navbar__version-label">v</span>
          <span className="navbar__version-num">{APP_VERSION}</span>
        </p>
      </div>
    </header>
  );
}
