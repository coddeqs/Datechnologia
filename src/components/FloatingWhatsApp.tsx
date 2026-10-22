import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { whatsappLink, DEFAULT_MESSAGE } from '../lib';

/** Botão fixo de WhatsApp: só aparece quando o topo e o contato (que já têm o botão) estão fora da tela */
export const FloatingWhatsApp: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const vistos = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.isIntersecting ? vistos.add(e.target.id) : vistos.delete(e.target.id);
        setVisible(vistos.size === 0);
      },
      { threshold: 0.15 },
    );
    ['home', 'contato'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={whatsappLink(DEFAULT_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar no WhatsApp"
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="botao-sinal fixed bottom-5 right-4 z-40 h-14 px-5 shadow-[0_12px_32px_-8px_rgb(0_245_255/0.35)] sm:bottom-7 sm:right-7"
        >
          <WhatsAppIcon className="h-6 w-6" size={24} />
          <span className="hidden sm:inline">WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
};
