import React, { lazy, Suspense, useEffect, useState } from 'react';
import ScrollEffects from './components/ScrollEffects';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CursorEffect from './components/CursorEffect';

// The WebGL particle background pulls in three.js (~500 kB). Load it lazily so
// it never blocks the first paint - the page is fully usable without it.
const ThreeScene = lazy(() => import('./components/ThreeScene'));

const THEME_KEY = 'sv-portfolio-theme';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) || 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  // Kick off the reveal animation once sections are mounted
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
    const nodes = document.querySelectorAll('.reveal');
    nodes.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen text-slate-100 selection:bg-cyan-500/30 selection:text-white antialiased">
      {/* Background layers */}
      <div className="fixed inset-0 -z-20 grid-bg pointer-events-none" />
      <Suspense fallback={null}>
        <ThreeScene />
      </Suspense>

      {/* Interactive overlays */}
      <ScrollEffects />
      <CursorEffect />

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main className="relative z-10">
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
