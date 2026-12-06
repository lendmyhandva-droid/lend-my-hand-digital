import { Eye, Flag, Handshake, HeartHandshake, ShieldCheck } from 'lucide-react';
import { BRAND_VALUES, type BrandValue } from '../data/portfolioData';

function ValueIcon({ icon }: { icon: BrandValue['icon'] }) {
  const cls = 'w-7 h-7 text-primary-container dark:text-inverse-primary';
  switch (icon) {
    case 'handshake':
      return <Handshake className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'heart':
      return <HeartHandshake className={cls} aria-hidden="true" />;
  }
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-surface-container dark:bg-on-surface py-16 md:py-24 transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-label text-xs font-semibold tracking-[0.05em] text-primary-container dark:text-inverse-primary">
              Who I Am
            </p>
            <h2 className="font-display font-bold text-3xl leading-9 md:text-[40px] md:leading-[48px] tracking-[-0.015em] text-on-surface dark:text-inverse-on-surface text-balance">
              About Me
            </h2>
            <p className="font-body text-lg leading-7 text-on-surface-variant dark:text-surface-variant">
              I help business owners and brands manage customer support and administrative tasks,
              allowing them to focus on the operational side of their businesses and achieve better
              work-life balance.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {BRAND_VALUES.map((val) => (
              <div
                key={val.id}
                className="bg-surface-container-lowest dark:bg-inverse-surface p-6 rounded-xl ambient-shadow border border-outline-variant/20 dark:border-outline/20 flex flex-col gap-3"
              >
                <ValueIcon icon={val.icon} />
                <h3 className="font-label font-semibold text-base tracking-[0.01em] text-on-surface dark:text-inverse-on-surface">
                  {val.title}
                </h3>
                <p className="font-body text-sm leading-5 text-on-surface-variant dark:text-surface-variant">
                  {val.description}
                </p>
              </div>
            ))}

            <div className="sm:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              <div className="bg-surface-container-lowest dark:bg-inverse-surface p-6 rounded-xl ambient-shadow border border-outline-variant/20 dark:border-outline/20">
                <div className="flex items-center gap-2 mb-2">
                  <Flag
                    className="w-5 h-5 text-primary-container dark:text-inverse-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-label text-xs font-semibold tracking-[0.05em] text-primary-container dark:text-inverse-primary">
                    Our Mission
                  </span>
                </div>
                <p className="font-label font-semibold text-xl leading-7 text-on-surface dark:text-inverse-on-surface">
                  Maximizing the potential of your business.
                </p>
              </div>

              <div className="bg-surface-container-lowest dark:bg-inverse-surface p-6 rounded-xl ambient-shadow border border-outline-variant/20 dark:border-outline/20">
                <div className="flex items-center gap-2 mb-2">
                  <Eye
                    className="w-5 h-5 text-primary-container dark:text-inverse-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-label text-xs font-semibold tracking-[0.05em] text-primary-container dark:text-inverse-primary">
                    Our Vision
                  </span>
                </div>
                <p className="font-label font-semibold text-xl leading-7 text-on-surface dark:text-inverse-on-surface">
                  To render superb quality digital assistance for your business.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
