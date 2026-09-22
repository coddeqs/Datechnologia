/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ParticleBackground } from './components/ParticleBackground';
import { LoadingScreen } from './components/LoadingScreen';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [initialService, setInitialService] = useState<string>('Sistemas Web & PC');
  const [initialMessage, setInitialMessage] = useState<string>('');

  // Scroll spy to update active navigation tab automatically
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'sobre', 'servicos', 'contato'];
      const scrollPosition = window.scrollY + 250;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent copying text, context menu, and dragging across the website
  useEffect(() => {
    const handleCopy = (e: ClipboardEvent) => {
      const activeEl = document.activeElement;
      const isInputField = activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.getAttribute('contenteditable') === 'true');
      if (!isInputField) {
        e.preventDefault();
      }
    };

    const handleSelectStart = (e: Event) => {
      const target = e.target as HTMLElement | null;
      const isInputField = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if (!isInputField) {
        e.preventDefault();
      }
    };

    document.addEventListener('copy', handleCopy);
    document.addEventListener('selectstart', handleSelectStart);

    return () => {
      document.removeEventListener('copy', handleCopy);
      document.removeEventListener('selectstart', handleSelectStart);
    };
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveTab(sectionId);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleSelectService = (serviceName: string) => {
    setInitialService(serviceName);
    setInitialMessage(`Olá! Tenho interesse no serviço de ${serviceName}. Gostaria de entender melhor a viabilidade técnica e valores.`);
    handleNavigate('contato');
  };

  return (
    <div className="relative min-h-screen bg-[#050714] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Mandatory Splash / Loading Screen on reload with spinning orbit ring around the logo */}
      <LoadingScreen minDuration={2200} />

      {/* Interactive Physics Particle Background */}
      <ParticleBackground />

      {/* Navigation Header */}
      <Navbar activeTab={activeTab} setActiveTab={handleNavigate} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero onNavigate={handleNavigate} />
        <About />
        <Services onSelectService={handleSelectService} />
        <ContactSection initialService={initialService} initialMessage={initialMessage} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Instant WhatsApp Component with Smart Docking & Mobile Bubble */}
      <FloatingWhatsApp />
    </div>
  );
}

