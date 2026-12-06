import { CheckCircle2 } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION_TIMELINE } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-surface-container dark:bg-on-surface py-16 md:py-24 transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="max-w-2xl mb-12 space-y-3">
          <p className="font-label text-xs font-semibold tracking-[0.05em] text-primary-container dark:text-inverse-primary">
            Background
          </p>
          <h2 className="font-display font-bold text-3xl leading-9 md:text-[40px] md:leading-[48px] tracking-[-0.015em] text-on-surface dark:text-inverse-on-surface text-balance">
            Experience and Learning Journey
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-label font-semibold text-xl leading-7 text-on-surface dark:text-inverse-on-surface">
              Education
            </h3>
            <div className="relative pl-8 space-y-8">
              <div
                aria-hidden="true"
                className="absolute left-2 top-2 bottom-2 w-px bg-primary-container/30 dark:bg-inverse-primary/30"
              />
              {EDUCATION_TIMELINE.map((item) => (
                <div key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[32px] top-1.5 w-4 h-4 rounded-full bg-secondary-container dark:bg-inverse-primary ring-4 ring-surface-container dark:ring-on-surface"
                  />
                  <div className="bg-surface-container-lowest dark:bg-inverse-surface p-6 rounded-xl ambient-shadow border border-outline-variant/20 dark:border-outline/20 space-y-1.5">
                    <div className="flex items-center gap-2 font-label text-xs font-semibold tracking-[0.05em] text-primary-container dark:text-inverse-primary tabular-nums">
                      <span>{item.period}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-on-surface-variant dark:text-surface-variant">
                        {item.category}
                      </span>
                    </div>
                    <h4 className="font-label font-semibold text-base tracking-[0.01em] text-on-surface dark:text-inverse-on-surface">
                      {item.degree}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-label font-semibold text-xl leading-7 text-on-surface dark:text-inverse-on-surface">
              Certifications and Learning
            </h3>
            <div className="bg-surface-container-lowest dark:bg-inverse-surface p-6 md:p-8 rounded-xl ambient-shadow border border-outline-variant/20 dark:border-outline/20">
              <ul className="space-y-4">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-secondary-container dark:text-inverse-primary mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-body text-base leading-6 text-on-surface dark:text-inverse-on-surface">
                      {cert}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
