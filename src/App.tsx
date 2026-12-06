import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Freelancers from './components/Freelancers';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { NAV_LINKS } from './data/agencyData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProjectType, setSelectedProjectType] = useState<string>('');

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const sectionElements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0,
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFEFC] text-[#35312F]">
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <Services />
        <Portfolio onSelectProjectType={setSelectedProjectType} />
        <Freelancers />
        <WhyChooseUs />
        <Process />
        <Contact preselectedProjectType={selectedProjectType} />
      </main>
      <Footer />
    </div>
  );
}
