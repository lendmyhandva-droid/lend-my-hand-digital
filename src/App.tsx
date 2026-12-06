import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header, type ThemeMode } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { QuizSection } from './components/QuizSection';
import { ServicesSection } from './components/ServicesSection';
import { ToolsSection } from './components/ToolsSection';
import { NAV_ITEMS, type ServiceOption } from './data/portfolioData';

const THEME_MODES: ThemeMode[] = ['system', 'light', 'dark'];

export default function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>('system');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [preselectedService, setPreselectedService] = useState<ServiceOption | ''>('');
  const [prefilledMessage, setPrefilledMessage] = useState<string>('');

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const syncThemeClass = () => {
      const isDark = themeMode === 'dark' || (themeMode === 'system' && mediaQuery.matches);
      document.documentElement.classList.toggle('dark', isDark);
    };

    syncThemeClass();

    const handleChange = () => {
      if (themeMode === 'system') {
        syncThemeClass();
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [themeMode]);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCycleTheme = () => {
    setThemeMode((prev) => {
      const nextIndex = (THEME_MODES.indexOf(prev) + 1) % THEME_MODES.length;
      return THEME_MODES[nextIndex];
    });
  };

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (service: ServiceOption) => {
    setPreselectedService(service);
    scrollToContact();
  };

  const handleApplyQuizRecommendation = (service: ServiceOption, summaryNote: string) => {
    setPreselectedService(service);
    setPrefilledMessage(summaryNote);
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface dark:bg-inverse-surface dark:text-inverse-on-surface">
      <Header
        themeMode={themeMode}
        onCycleTheme={handleCycleTheme}
        activeSection={activeSection}
      />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <ExperienceSection />
        <ToolsSection />
        <QuizSection onApplyQuizRecommendation={handleApplyQuizRecommendation} />
        <ContactSection
          preselectedService={preselectedService}
          prefilledMessage={prefilledMessage}
        />
      </main>

      <Footer />
    </div>
  );
}
