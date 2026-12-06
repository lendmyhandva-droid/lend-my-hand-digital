import { type FormEvent, useEffect, useState } from 'react';
import { Camera, Globe, Mail, Share2 } from 'lucide-react';
import { CONTACT_LINKS, type ServiceOption } from '../data/portfolioData';

interface ContactSectionProps {
  preselectedService: ServiceOption | '';
  prefilledMessage: string;
}

const SERVICE_OPTIONS: ServiceOption[] = [
  'Customer Support',
  'Administrative Assistance',
  'Data Entry',
  'Online Research',
  'A combination of services',
];

export function ContactSection({ preselectedService, prefilledMessage }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<ServiceOption | ''>('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setSubmitted(false);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage);
      setSubmitted(false);
    }
  }, [prefilledMessage]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !service || !trimmedMessage) {
      setFormError('Please complete all required fields before submitting.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setService('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="bg-surface dark:bg-inverse-surface py-16 md:py-24 transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-label text-xs font-semibold tracking-[0.05em] text-primary-container dark:text-inverse-primary">
              Get in Touch
            </p>
            <h2 className="font-display font-bold text-3xl leading-9 md:text-[40px] md:leading-[48px] tracking-[-0.015em] text-on-surface dark:text-inverse-on-surface text-balance">
              Let&apos;s Work Together
            </h2>
            <p className="font-body text-lg leading-7 text-on-surface-variant dark:text-surface-variant">
              Have tasks that need a reliable helping hand? Let&apos;s discuss how Lend My Hand
              Digital can support your business.
            </p>

            <div className="space-y-4 pt-2">
              <a
                href={`mailto:${CONTACT_LINKS.email}`}
                className="flex items-center gap-3 p-4 rounded-xl bg-surface-container-lowest dark:bg-on-surface ambient-shadow border border-outline-variant/20 dark:border-outline/20 hover:border-secondary-container/50 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
              >
                <Mail
                  className="w-5 h-5 text-primary-container dark:text-inverse-primary shrink-0"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="font-label text-xs font-semibold tracking-[0.05em] text-on-surface-variant dark:text-surface-variant">
                    Email
                  </p>
                  <p className="font-body text-base text-on-surface dark:text-inverse-on-surface truncate">
                    {CONTACT_LINKS.email}
                  </p>
                </div>
              </a>

              <a
                href={CONTACT_LINKS.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-xl bg-surface-container-lowest dark:bg-on-surface ambient-shadow border border-outline-variant/20 dark:border-outline/20 hover:border-secondary-container/50 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
              >
                <Globe
                  className="w-5 h-5 text-primary-container dark:text-inverse-primary shrink-0"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="font-label text-xs font-semibold tracking-[0.05em] text-on-surface-variant dark:text-surface-variant">
                    Website
                  </p>
                  <p className="font-body text-base text-on-surface dark:text-inverse-on-surface truncate">
                    {CONTACT_LINKS.websiteLabel}
                  </p>
                </div>
              </a>

              <div className="grid grid-cols-2 gap-4">
                <a
                  href={CONTACT_LINKS.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl bg-surface-container-lowest dark:bg-on-surface ambient-shadow border border-outline-variant/20 dark:border-outline/20 hover:border-secondary-container/50 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
                >
                  <Share2
                    className="w-5 h-5 text-primary-container dark:text-inverse-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-label text-sm font-semibold tracking-[0.04em] text-on-surface dark:text-inverse-on-surface">
                    Facebook
                  </span>
                </a>

                <a
                  href={CONTACT_LINKS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl bg-surface-container-lowest dark:bg-on-surface ambient-shadow border border-outline-variant/20 dark:border-outline/20 hover:border-secondary-container/50 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
                >
                  <Camera
                    className="w-5 h-5 text-primary-container dark:text-inverse-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-label text-sm font-semibold tracking-[0.04em] text-on-surface dark:text-inverse-on-surface">
                    Instagram
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-surface-container-lowest dark:bg-on-surface p-6 md:p-10 rounded-xl ambient-shadow border border-outline-variant/20 dark:border-outline/20">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-label text-sm font-semibold tracking-[0.04em] text-on-surface dark:text-inverse-on-surface mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-outline-variant dark:border-outline bg-surface-container-lowest dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface px-4 py-3 font-body text-base focus:outline-none focus:ring-2 focus:ring-secondary-container"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-label text-sm font-semibold tracking-[0.04em] text-on-surface dark:text-inverse-on-surface mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-outline-variant dark:border-outline bg-surface-container-lowest dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface px-4 py-3 font-body text-base focus:outline-none focus:ring-2 focus:ring-secondary-container"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="block font-label text-sm font-semibold tracking-[0.04em] text-on-surface dark:text-inverse-on-surface mb-2"
                >
                  Service of interest
                </label>
                <select
                  id="contact-service"
                  required
                  value={service}
                  onChange={(e) => {
                    setService(e.target.value as ServiceOption | '');
                    if (formError) setFormError('');
                  }}
                  className="w-full rounded-lg border border-outline-variant dark:border-outline bg-surface-container-lowest dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface px-4 py-3 font-body text-base focus:outline-none focus:ring-2 focus:ring-secondary-container"
                >
                  <option value="">Select a service...</option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-label text-sm font-semibold tracking-[0.04em] text-on-surface dark:text-inverse-on-surface mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="Tell me about the tasks you need help with..."
                  className="w-full rounded-lg border border-outline-variant dark:border-outline bg-surface-container-lowest dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface px-4 py-3 font-body text-base focus:outline-none focus:ring-2 focus:ring-secondary-container"
                />
              </div>

              {formError && (
                <p role="alert" className="text-error dark:text-error-container font-body text-sm">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-lg bg-primary-container text-on-primary font-label text-sm font-semibold tracking-[0.04em] hover:bg-primary transition-all duration-200 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
              >
                Submit
              </button>

              {submitted && (
                <div
                  role="status"
                  className="p-4 rounded-lg bg-primary-fixed dark:bg-inverse-surface text-on-primary-fixed-variant dark:text-inverse-primary font-body text-base space-y-2"
                >
                  <p>
                    Thank you! This is a portfolio demo. No information has been sent or stored.
                    Please contact me directly through my email address.
                  </p>
                  <a
                    href={`mailto:${CONTACT_LINKS.email}`}
                    className="inline-block font-label text-sm font-semibold underline underline-offset-4 hover:opacity-80"
                  >
                    {CONTACT_LINKS.email}
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
