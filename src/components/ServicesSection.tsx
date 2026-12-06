import { ArrowRight, ClipboardCheck, Database, Globe, Headphones } from 'lucide-react';
import { SERVICES, type ServiceItem, type ServiceOption } from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceOption) => void;
}

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const cls = 'w-7 h-7';
  switch (icon) {
    case 'support':
      return <Headphones className={cls} aria-hidden="true" />;
    case 'clipboard':
      return <ClipboardCheck className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'search':
      return <Globe className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="bg-surface dark:bg-inverse-surface py-16 md:py-24 transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="max-w-2xl mb-12 space-y-3">
          <p className="font-label text-xs font-semibold tracking-[0.05em] text-primary-container dark:text-inverse-primary">
            Services
          </p>
          <h2 className="font-display font-bold text-3xl leading-9 md:text-[40px] md:leading-[48px] tracking-[-0.015em] text-on-surface dark:text-inverse-on-surface text-balance">
            How I Can Support Your Business
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-surface-container-lowest dark:bg-on-surface p-8 rounded-xl ambient-shadow border border-outline-variant/20 dark:border-outline/20 hover:border-secondary-container/50 transition-all duration-200 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-4">
                <div className="w-12 h-12 rounded-lg bg-surface-container dark:bg-inverse-surface flex items-center justify-center text-primary-container dark:text-inverse-primary">
                  <ServiceIcon icon={service.icon} />
                </div>
                <h3 className="font-label font-semibold text-xl leading-7 text-on-surface dark:text-inverse-on-surface">
                  {service.title}
                </h3>
                <p className="font-body text-base leading-6 text-on-surface-variant dark:text-surface-variant">
                  {service.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectService(service.title)}
                className="inline-flex items-center gap-1.5 font-label text-xs font-semibold tracking-[0.04em] text-primary-container dark:text-inverse-primary hover:text-primary dark:hover:text-primary-fixed transition-colors duration-200 w-fit cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container rounded-sm"
              >
                <span>Inquire about this service</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
