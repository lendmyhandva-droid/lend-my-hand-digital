import { CONTACT_LINKS, NAV_ITEMS } from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-surface-container dark:bg-inverse-surface border-t border-outline-variant/20 dark:border-outline/20 transition-colors duration-200">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-10 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-3">
            <BrandLogo className="h-9 w-9" />
            <div>
              <p className="font-label font-semibold text-lg leading-7 text-primary dark:text-inverse-primary">
                Lend My Hand Digital
              </p>
              <p className="font-body text-sm text-on-surface-variant dark:text-surface-variant">
                Here, we are &ldquo;Client First&rdquo;.
              </p>
            </div>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="font-body text-sm text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors duration-200 whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-6 border-t border-outline-variant/40 dark:border-outline/20">
          <p className="font-body text-sm text-on-surface-variant dark:text-surface-variant tabular-nums">
            &copy; {currentYear} Lend My Hand Digital. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${CONTACT_LINKS.email}`}
              className="font-body text-sm text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors duration-200"
            >
              {CONTACT_LINKS.email}
            </a>
            <a
              href={CONTACT_LINKS.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-sm text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors duration-200"
            >
              Website
            </a>
            <a
              href={CONTACT_LINKS.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-sm text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors duration-200"
            >
              Facebook
            </a>
            <a
              href={CONTACT_LINKS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-sm text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors duration-200"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
