import { useState, useEffect } from 'react';
import { navLinks } from '../data/portfolioData';

export default function Navbar({ activeSection, isLight, onToggleTheme, scrollProgress }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 40);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? isLight
            ? 'bg-white/95 border-slate-200 shadow-sm'
            : 'bg-[#090C15]/95 border-white/10 shadow-lg'
          : isLight
            ? 'bg-[#F7F9FC]/85 border-slate-200/60'
            : 'bg-[#090C15]/80 border-white/5'
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3px] z-[60] bg-gradient-to-r from-[#A855F7] via-[#38BDF8] to-[#EC4899] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-[70px] flex items-center justify-between">
        <a href="#home" className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text)]">
          Jaya<span className="text-[var(--primary)]"> Beulah</span> J
        </a>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`text-sm font-medium transition-colors duration-200 relative py-1 ${
                    isActive
                      ? 'text-[var(--primary)] font-semibold'
                      : 'text-[var(--paragraph)] hover:text-[var(--primary)]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[var(--primary)]" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="w-10 h-10 rounded-full flex items-center justify-center border border-[var(--border)] bg-[var(--card-bg)] text-[var(--primary)] hover:scale-105 transition-transform cursor-pointer"
          >
            <i className={`fas ${isLight ? 'fa-sun' : 'fa-moon'}`} />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center border border-[var(--border)] bg-[var(--card-bg)] text-[var(--text)] cursor-pointer"
          >
            <i className={`fa-solid ${menuOpen ? 'fa-times' : 'fa-bars'}`} />
          </button>
        </div>
      </nav>

      {/* Mobile 2-Column Drawer */}
      {menuOpen && (
        <div
          className={`lg:hidden border-t px-4 py-6 ${
            isLight ? 'bg-[#F7F9FC] border-slate-200' : 'bg-[#090C15] border-white/10'
          }`}
        >
          <ul className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-center py-3 px-3 rounded-xl text-sm font-semibold border transition-colors ${
                      isActive
                        ? 'bg-[var(--primary)]/15 border-[var(--primary)]/50 text-[var(--primary)]'
                        : isLight
                          ? 'bg-white border-slate-200 text-slate-700 hover:border-[var(--primary)]/40'
                          : 'bg-white/5 border-white/10 text-[var(--text)] hover:border-[var(--primary)]/40'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
