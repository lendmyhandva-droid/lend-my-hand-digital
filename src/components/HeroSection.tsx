import { ArrowRight, BadgeCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export function HeroSection() {
  return (
    <section
      id="home"
      className="bg-surface dark:bg-inverse-surface py-16 md:py-24 transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2 text-primary dark:text-inverse-primary font-label text-xs font-semibold tracking-[0.05em]">
            <BadgeCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Customer Support and Administrative Virtual Assistant</span>
          </div>

          <div className="space-y-3">
            <p className="font-label font-semibold text-base tracking-[0.01em] text-primary-container dark:text-inverse-primary">
              Lend My Hand Digital
            </p>
            <h1 className="font-display font-bold text-4xl leading-[44px] md:text-[56px] md:leading-[64px] tracking-[-0.02em] text-on-surface dark:text-inverse-on-surface text-balance">
              Your Business Deserves a Reliable Helping Hand.
            </h1>
          </div>

          <p className="font-body text-lg leading-7 text-on-surface-variant dark:text-surface-variant max-w-xl">
            Reliable customer support and administrative assistance to help business owners stay
            focused on what matters most.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2 w-full sm:w-auto">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-primary-container text-on-primary font-label text-sm font-semibold tracking-[0.04em] hover:bg-primary transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-primary-container dark:border-inverse-primary text-primary-container dark:text-inverse-primary font-label text-sm font-semibold tracking-[0.04em] hover:bg-primary-fixed/30 dark:hover:bg-on-surface transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
            >
              <span>Explore My Services</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[380px] aspect-square rounded-xl bg-surface-container-lowest dark:bg-on-surface p-8 flex flex-col items-center justify-center ambient-shadow border border-outline-variant/30 dark:border-outline/20">
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-xl bg-surface-container-low dark:bg-inverse-surface p-4 flex items-center justify-center mb-6">
              <BrandLogo className="w-32 h-32" size="lg" />
            </div>
            <p className="font-label font-semibold text-xl leading-7 text-primary dark:text-inverse-primary text-center">
              Lend My Hand Digital
            </p>
            <p className="font-body text-sm text-on-surface-variant dark:text-surface-variant text-center mt-1">
              Here, we are &ldquo;Client First&rdquo;.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
