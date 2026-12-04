import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import CetproLogo from './CetproLogo';
import { NAV_LINKS } from '../data/cetproData';
import { SITE_CONFIG } from '../config/siteConfig';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#inicio');
  const [hoveredLink, setHoveredLink] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sincroniza la sección activa usando IntersectionObserver
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Cerrar menú móvil con tecla Escape
  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (href) => {
    setActiveSection(href);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl shadow-soft border-b border-slate-200/80 dark:border-slate-800/80 py-2.5'
          : 'bg-cetpro-navy/40 backdrop-blur-md border-b border-white/10 py-3.5 sm:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Identidad / Marca */}
          <a
            href="#inicio"
            onClick={() => handleLinkClick('#inicio')}
            className="group flex items-center gap-2.5 sm:gap-3 min-w-0"
          >
            <CetproLogo className="w-10 h-10 sm:w-12 sm:h-12" />
            <div className="leading-tight min-w-0">
              <span
                className={`block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] truncate transition-colors ${
                  isScrolled ? 'text-cetpro-blue dark:text-amber-300' : 'text-amber-300'
                }`}
              >
                {SITE_CONFIG.institution.dre} • Subtanjalla
              </span>
              <span
                className={`block text-sm sm:text-lg font-extrabold tracking-tight truncate transition-colors ${
                  isScrolled
                    ? 'text-slate-900 dark:text-white group-hover:text-cetpro-blue dark:group-hover:text-amber-200'
                    : 'text-white group-hover:text-amber-200'
                }`}
              >
                {SITE_CONFIG.institution.shortName}
              </span>
            </div>
          </a>

          {/* Navegación Desktop */}
          <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-1">
            <ul
              className="flex items-center gap-1"
              onMouseLeave={() => setHoveredLink(null)}
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href;
                const isHovered = hoveredLink === link.href;

                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => handleLinkClick(link.href)}
                      onMouseEnter={() => setHoveredLink(link.href)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`relative px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors inline-flex flex-col items-center ${
                        isScrolled
                          ? isActive
                            ? 'text-cetpro-blue dark:text-amber-300'
                            : 'text-slate-700 dark:text-slate-200 hover:text-cetpro-blue dark:hover:text-white'
                          : isActive
                          ? 'text-amber-300'
                          : 'text-white/90 hover:text-white'
                      }`}
                    >
                      <span className="relative z-10">{link.label}</span>

                      {isHovered && (
                        <motion.span
                          layoutId="navHoverPill"
                          className={`absolute inset-0 rounded-xl -z-0 ${
                            isScrolled ? 'bg-blue-50/90 dark:bg-slate-800/90' : 'bg-white/10'
                          }`}
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}

                      {(isActive || isHovered) && (
                        <motion.span
                          layoutId="navUnderline"
                          className={`absolute bottom-1 h-0.5 w-5 rounded-full ${
                            isScrolled ? 'bg-cetpro-amber dark:bg-amber-400' : 'bg-amber-400'
                          }`}
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* CTA Inscríbete + Menú Móvil */}
          <div className="flex items-center gap-2.5 shrink-0">
            <motion.a
              href="#contacto"
              onClick={() => handleLinkClick('#contacto')}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md hover:shadow-glow transition-shadow"
            >
              <Sparkles className="w-4 h-4 text-slate-950" aria-hidden="true" />
              <span>Inscríbete</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </motion.a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              className={`lg:hidden inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl font-semibold text-sm transition-colors min-h-[42px] ${
                isScrolled
                  ? 'text-slate-800 bg-slate-100 hover:bg-slate-200 dark:text-white dark:bg-slate-800 dark:hover:bg-slate-700'
                  : 'text-white bg-white/15 hover:bg-white/25'
              }`}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
              <span>Menú</span>
            </button>
          </div>
        </div>
      </div>

      {/* Panel de Navegación Móvil */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="lg:hidden bg-white/98 dark:bg-slate-950/98 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 shadow-xl max-h-[calc(100dvh-4.25rem)] overflow-y-auto"
          >
            <nav aria-label="Navegación móvil" className="max-w-7xl mx-auto px-4 pt-3 pb-5">
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.href;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => handleLinkClick(link.href)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                          isActive
                            ? 'bg-cetpro-light dark:bg-blue-950/70 text-cetpro-blue dark:text-amber-300 border-l-4 border-cetpro-amber'
                            : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-cetpro-blue dark:hover:text-white'
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="text-xs font-bold uppercase tracking-wider text-cetpro-gold dark:text-amber-400">
                            Actual
                          </span>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <a
                  href="#contacto"
                  onClick={() => handleLinkClick('#contacto')}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-base font-bold bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>Inscríbete Ahora</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
