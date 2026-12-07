import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import MobileBottomNav from './components/MobileBottomNav';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Internship from './components/Internship';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Leadership from './components/Leadership';
import Certifications from './components/Certifications';
import ResumeReader from './components/ResumeReader';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  const [isLight, setIsLight] = useState(() => localStorage.getItem('theme') === 'light');
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);

  // Sync theme class on body
  useEffect(() => {
    document.body.classList.toggle('light', isLight);
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  }, [isLight]);

  // Single passive, rAF-throttled scroll listener for progress bar & top button
  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

      setScrollProgress(pct);
      setShowTopBtn(scrollTop > 320);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // IntersectionObserver for active nav tracking (zero scroll-jank)
  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen relative overflow-x-clip">
      {/* Subtle static ambient background (no blur-layer repainting during scroll) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background: isLight
            ? 'radial-gradient(circle at 15% 15%, rgba(184,134,11,0.06), transparent 45%), radial-gradient(circle at 85% 25%, rgba(124,58,237,0.06), transparent 45%)'
            : 'radial-gradient(circle at 15% 15%, rgba(212,175,55,0.08), transparent 45%), radial-gradient(circle at 85% 25%, rgba(168,85,247,0.08), transparent 45%)',
        }}
      />

      <Navbar
        activeSection={activeSection}
        isLight={isLight}
        onToggleTheme={() => setIsLight((prev) => !prev)}
        scrollProgress={scrollProgress}
      />

      <main>
        <Hero />
        <About />
        <Education />
        <Internship />
        <Projects />
        <Skills />
        <Leadership />
        <Certifications />
        <ResumeReader isLight={isLight} />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop visible={showTopBtn} />
      <MobileBottomNav activeSection={activeSection} isLight={isLight} />
    </div>
  );
}
