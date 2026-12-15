import {useEffect, useState} from 'react';
import Navbar, {NavSection} from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesCarousel from './components/ServicesCarousel';
import StoreSection from './components/StoreSection';
import ContactsSection from './components/ContactsSection';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('inicio');

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    const target = document.getElementById(section);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  useEffect(() => {
    const ids: NavSection[] = ['inicio', 'servicios', 'tienda', 'contactos'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as NavSection;
          setActiveSection(id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#141414]">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
      <main>
        <HeroSection />
        <ServicesCarousel />
        <StoreSection />
        <ContactsSection />
      </main>
    </div>
  );
}
