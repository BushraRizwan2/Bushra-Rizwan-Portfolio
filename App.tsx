import React, { useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import WhyTrustMeSection from './components/WhyTrustMeSection';
import AboutSection from './components/AboutSection';
import PortfolioSection from './components/PortfolioSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import TechStackSection from './components/TechStackSection';
import WorkExperienceSection from './components/WorkExperienceSection';
import Spotlight from './components/Spotlight';
import FloatingShapes from './components/FloatingShapes';
import { useAdmin } from './AdminContext';
import AdminPanel from './components/AdminPanel';
import { useTheme } from './ThemeContext';
import AttributesSection from './components/AttributesSection';

const App: React.FC = () => {
  const { siteData, isLoaded } = useAdmin();
  const { theme } = useTheme();

  useEffect(() => {
    if (isLoaded) {
      const currentTheme = siteData.theme[theme];
      document.documentElement.style.setProperty('--bg-color-light', siteData.theme.light.background);
      document.documentElement.style.setProperty('--bg-color-dark', siteData.theme.dark.background);
      document.documentElement.style.setProperty('--primary-color-from', currentTheme.primaryFrom);
      document.documentElement.style.setProperty('--primary-color-to', currentTheme.primaryTo);
    }
  }, [siteData.theme, theme, isLoaded]);

  if (!isLoaded) {
    return (
        <div className="w-screen h-screen flex items-center justify-center bg-white dark:bg-slate-900">
            <div className="text-xl font-medium text-slate-700 dark:text-slate-300">Loading...</div>
        </div>
    );
  }

  return (
    <div className="relative isolate text-slate-700 dark:text-slate-300 font-sans leading-relaxed">
      <AdminPanel />
      <FloatingShapes />
      <Spotlight />
      <div className="relative z-10">
        <Header />
        <main>
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <WhyTrustMeSection />
          <AttributesSection />
          <TechStackSection />
          <WorkExperienceSection />
          <PortfolioSection />
          <TestimonialsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;