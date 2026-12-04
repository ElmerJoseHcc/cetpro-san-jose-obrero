import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../config/siteConfig';

export default function FloatingWhatsApp() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40">
      <motion.a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contáctanos por WhatsApp para informes de matrícula"
        whileHover={{ scale: 1.07, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="group relative flex items-center gap-2.5 pl-4 pr-4 sm:pr-5 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-extrabold text-sm shadow-xl border-2 border-white"
      >
        {/* Onda de pulso sutil */}
        {!prefersReducedMotion && (
          <span
            className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 pointer-events-none"
            aria-hidden="true"
          />
        )}

        <MessageCircle className="w-6 h-6 fill-slate-950/10 text-slate-950 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline tracking-tight">WhatsApp Informes</span>
      </motion.a>
    </div>
  );
}
