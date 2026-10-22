/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { LoadingScreen } from './components/LoadingScreen';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Estimator } from './components/Estimator';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ESTIMATOR_SERVICES } from './data/content';

const LOADING_MS = 1900;

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [estimatorService, setEstimatorService] = useState<string>(ESTIMATOR_SERVICES[0].id);
  const [estimatorFeatures, setEstimatorFeatures] = useState<string[]>([]);

  // Scroll spy para marcar a seção ativa na navegação
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'servicos', 'prazo', 'sobre', 'contato'];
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

  // Bloqueia cópia e seleção de texto fora dos campos de formulário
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
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEstimate = (estimatorId: string) => {
    setEstimatorService(estimatorId);
    handleNavigate('prazo');
  };

  return (
    <div className="relative min-h-screen">
      <LoadingScreen minDuration={LOADING_MS} />

      <Navbar activeTab={activeTab} setActiveTab={handleNavigate} />

      <main>
        <Hero onNavigate={handleNavigate} delay={LOADING_MS / 1000 + 0.2} />
        <Services onEstimate={handleEstimate} />
        <Estimator
          serviceId={estimatorService}
          onServiceChange={setEstimatorService}
          features={estimatorFeatures}
          onFeaturesChange={setEstimatorFeatures}
        />
        <About />
        <ContactSection />
      </main>

      <Footer />

      <FloatingWhatsApp />
    </div>
  );
}
