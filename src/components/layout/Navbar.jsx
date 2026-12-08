import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './LanguageSwitcher.jsx';
import { resumeEnabled, translationsEnabled } from '../../config/features.js';
import { NAV_LINK_BASE } from './navLinkClass.js';
import { Container } from '../ui/Container.jsx';

/**
 * Routes rendered in both the desktop and mobile nav lists. `labelKey`
 * resolves against the `common` namespace via useTranslation; an item
 * with a `flag` is shown only while that feature flag is on.
 */
const NAV_ITEMS = [
  { to: '/', end: true, labelKey: 'navbar.home' },
  { to: '/work', end: false, labelKey: 'navbar.work' },
  { to: '/resume', end: false, labelKey: 'navbar.resume', flag: resumeEnabled },
  { to: '/contact', end: false, labelKey: 'navbar.contact' },
];

/**
 * The route links shared by the desktop and mobile menus. `onNavigate`
 * is called after a link is clicked — the mobile menu uses it to close
 * itself; the desktop menu has no need to pass one. Takes `t` from
 * Navbar rather than calling `useTranslation` itself, since it's
 * mounted twice per render (desktop and mobile) and Navbar already
 * holds one.
 *
 * @param {{
 *   navLinkClass: (state: { isActive: boolean }) => string,
 *   onNavigate?: () => void,
 *   t: (key: string) => string,
 * }} props
 */
function NavLinks({ navLinkClass, onNavigate, t }) {
  return (
    <>
      {NAV_ITEMS.filter((item) => !item.flag || item.flag()).map((item) => (
        <li key={item.to}>
          <NavLink
            to={item.to}
            end={item.end}
            className={navLinkClass}
            onClick={onNavigate}
          >
            {t(item.labelKey)}
          </NavLink>
        </li>
      ))}
    </>
  );
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation('common');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `${NAV_LINK_BASE} font-medium inline-flex items-center ${
      isActive
        ? 'text-brand-teal underline underline-offset-4'
        : 'text-brand-light'
    }`;

  return (
    <>
      {/* Skip-to-content link — first focusable element in the DOM */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:start-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-teal focus:text-white focus:rounded focus:ring-2 focus:ring-white focus:outline-none"
      >
        {t('navbar.skipLink')}
      </a>

      <header className="sticky top-0 z-40 bg-brand-dark border-b border-brand-navy shadow-sm">
        <nav aria-label={t('navbar.navAriaLabel')}>
          <Container className="flex items-center justify-between h-16">
            {/* Logo */}
            <NavLink
              to="/"
              aria-label={t('navbar.brandAriaLabel')}
              className="inline-flex items-center min-h-touch text-brand-light font-semibold text-lg hover:text-brand-teal transition-colors focus:outline-none focus:ring-2 focus:ring-brand-teal focus:ring-offset-2 focus:ring-offset-brand-dark rounded px-1"
            >
              {t('navbar.brand')}
            </NavLink>

            {/* Desktop nav links */}
            <ul
              className="hidden sm:flex items-center gap-2 list-none m-0 p-0"
              role="list"
            >
              <NavLinks navLinkClass={navLinkClass} t={t} />
              {translationsEnabled() && (
                <li>
                  <LanguageSwitcher />
                </li>
              )}
            </ul>

            {/* Mobile hamburger */}
            <button
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? t('navbar.closeMenu') : t('navbar.openMenu')}
              onClick={() => setIsOpen(!isOpen)}
              className="sm:hidden flex items-center justify-center min-h-touch min-w-touch rounded text-brand-light hover:text-brand-teal transition-colors focus:outline-none focus:ring-2 focus:ring-brand-teal focus:ring-offset-2 focus:ring-offset-brand-dark"
            >
              <svg
                aria-hidden="true"
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </Container>
        </nav>

        {/* Mobile menu */}
        {isOpen && (
          <nav
            id="mobile-menu"
            aria-label={t('navbar.mobileAriaLabel')}
            className="sm:hidden border-t border-brand-navy bg-brand-dark"
          >
            <ul
              className="flex flex-col px-4 py-3 gap-1 list-none m-0 p-0"
              role="list"
            >
              <NavLinks
                navLinkClass={navLinkClass}
                onNavigate={() => setIsOpen(false)}
                t={t}
              />
              {translationsEnabled() && (
                <li className="pt-1">
                  <LanguageSwitcher />
                </li>
              )}
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
