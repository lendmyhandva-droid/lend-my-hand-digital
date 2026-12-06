import { useState } from 'react';
import { Menu, Monitor, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';

export type ThemeMode = 'system' | 'light' | 'dark';

interface HeaderProps {
  themeMode: ThemeMode;
  onCycleTheme: () => void;
  activeSection: string;
}

export function Header({ themeMode, onCycleTheme, activeSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const themeMeta: Record<ThemeMode, { label: string; title: string }> = {
    system: {
      label: 'Theme mode: System. Click to switch to Light mode.',
      title: 'Theme: System',
    },
    light: {
      label: 'Theme mode: Light. Click to switch to Dark mode.',
      title: 'Theme: Light',
    },
    dark: {
      label: 'Theme mode: Dark. Click to switch to System mode.',
      title: 'Theme: Dark',
    },
  };

  return (
    <header className="sticky top-0 w-full z-50 bg-surface dark:bg-inverse-surface shadow-sm dark:shadow-none border-b border-outline-variant/20 dark:border-outline/20 transition-colors duration-200">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 flex justify-between items-center gap-8 py-3.5">
        <a
          href="#home"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container rounded-lg shrink-0"
        >
          <BrandLogo className="h-9 w-9" />
          <span className="font-label font-semibold text-lg md:text-xl text-primary dark:text-inverse-primary tracking-tight whitespace-nowrap shrink-0">
            Lend My Hand Digital
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`font-label text-sm font-semibold tracking-[0.04em] pb-1 whitespace-nowrap shrink-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container rounded-sm ${
                  isActive
                    ? 'text-primary dark:text-inverse-primary border-b-2 border-primary dark:border-inverse-primary'
                    : 'text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onCycleTheme}
            aria-label={themeMeta[themeMode].label}
            title={themeMeta[themeMode].title}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container dark:bg-on-surface text-on-surface-variant dark:text-inverse-on-surface hover:text-primary dark:hover:text-inverse-primary transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container cursor-pointer"
          >
            {themeMode === 'light' && <Sun className="w-5 h-5" aria-hidden="true" />}
            {themeMode === 'dark' && <Moon className="w-5 h-5" aria-hidden="true" />}
            {themeMode === 'system' && <Monitor className="w-5 h-5" aria-hidden="true" />}
          </button>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-primary-container text-on-primary font-label text-sm font-semibold tracking-[0.04em] hover:bg-primary transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
          >
            Let&apos;s Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="lg:hidden w-10 h-10 rounded-lg flex items-center justify-center bg-surface-container dark:bg-on-surface text-on-surface dark:text-inverse-on-surface transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-lowest dark:bg-inverse-surface px-4 pb-6 pt-2 border-t border-outline-variant/20 dark:border-outline/20 shadow-sm dark:shadow-none">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2.5 px-3 rounded-lg font-label text-sm font-semibold tracking-[0.04em] transition-colors duration-200 ${
                    isActive
                      ? 'text-primary dark:text-inverse-primary bg-surface-container dark:bg-on-surface'
                      : 'text-on-surface-variant dark:text-surface-variant hover:bg-surface-container dark:hover:bg-on-surface'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 py-3 px-4 rounded-lg bg-primary-container text-on-primary font-label text-sm font-semibold tracking-[0.04em] text-center hover:bg-primary transition-colors duration-200"
            >
              Let&apos;s Connect
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
