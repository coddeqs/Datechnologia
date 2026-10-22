import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { whatsappLink, DEFAULT_MESSAGE } from '../lib';

/** Botão fixo de WhatsApp: aparece depois do topo e some quando a seção de contato está na tela */
export const FloatingWhatsApp: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const contato = document.getElementById('contato');
      const contatoVisivel = contato ? contato.getBoundingClientRect().top < window.innerHeight * 0.8 : false;
      setVisible(window.scrollY > window.innerHeight * 0.7 && !contatoVisivel);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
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
          transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
          className="placa-verde fixed bottom-5 right-4 z-40 flex h-14 items-center gap-2.5 px-5 font-bold sm:bottom-7 sm:right-7"
        >
          <WhatsAppIcon className="h-6 w-6" size={24} />
          <span className="hidden sm:inline">WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
};
