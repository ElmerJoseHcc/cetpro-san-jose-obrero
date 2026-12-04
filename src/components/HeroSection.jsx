import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  MessageCircle,
  BadgeCheck,
  Sparkles,
  ChevronDown,
  MapPin,
  Baby,
  HeartHandshake,
} from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';

export default function HeroSection() {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // Animación vinculada al scroll (useScroll + useTransform):
  // La imagen principal se desvanece suavemente (opacity 1 -> 0) con efecto escala/parallax.
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const bgScale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [1, 1.14]
  );
  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['0%', '18%']
  );
  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['0%', '14%']
  );
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);

  return (
    <section
      id="inicio"
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative min-h-[92dvh] lg:min-h-[96dvh] flex items-center overflow-hidden bg-cetpro-navy text-white pt-28 pb-20 lg:pt-32 lg:pb-28"
    >
      {/* Fondo de imagen con efecto Scroll Fade-Out + Escala Parallax */}
      <motion.div
        style={{
          opacity: bgOpacity,
          scale: bgScale,
          y: bgY,
        }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="/images/hero-taller.jpg"
          alt="Estudiantes y docentes en taller técnico productivo del CETPRO San José Obrero en Ica"
          fetchPriority="high"
          width="1600"
          height="900"
          className="w-full h-full object-cover object-center"
        />
        {/* Superposición institucional azul profundo para máxima legibilidad */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#07255B]/95 via-[#0B3B8C]/85 to-[#0B3B8C]/55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#07255B] via-transparent to-[#07255B]/45"
          aria-hidden="true"
        />
      </motion.div>

      {/* Textura luminosa decorativa */}
      <div className="absolute inset-0 z-0 bg-hero-mesh pointer-events-none" aria-hidden="true" />

      {/* Contenido Principal */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            {/* Badge Superior Oficial */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="inline-flex flex-wrap items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold text-amber-200 mb-6"
            >
              <BadgeCheck className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
              <span>
                Institución Pública Oficial • {SITE_CONFIG.institution.dre} /{' '}
                {SITE_CONFIG.institution.ugel}
              </span>
              <span className="hidden sm:inline text-white/40">|</span>
              <span className="hidden sm:inline text-white/90">Certificación a nombre del MINEDU</span>
            </motion.div>

            {/* Título Principal Impactante */}
            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white"
            >
              Formación Técnica de Calidad para tu{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200">
                Futuro Emprendedor
              </span>
            </motion.h1>

            {/* Subtítulo */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: 'easeOut' }}
              className="mt-6 text-lg sm:text-xl text-blue-100/95 max-w-2xl leading-relaxed font-normal"
            >
              Más de 36 años formando jóvenes y adultos competentes en Ica, listos para el
              mercado laboral.
            </motion.p>

            {/* Botones de Acción */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: 'easeOut' }}
              className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <motion.a
                href="#especialidades"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl text-base font-bold bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 shadow-lg hover:shadow-glow transition-all min-h-[52px]"
              >
                <span>Ver Especialidades</span>
                <ArrowRight
                  className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.a>

              <motion.a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl text-base font-bold bg-white/12 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md transition-all min-h-[52px]"
              >
                <MessageCircle
                  className="w-5 h-5 text-emerald-400 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>Contáctanos por WhatsApp</span>
              </motion.a>
            </motion.div>

            {/* Banner visible en móvil/tablet del Plus de Cuidado Infantil */}
            <motion.a
              href="#cuidado-infantil"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38 }}
              className="mt-6 lg:hidden flex items-start gap-3.5 p-4 rounded-2xl bg-gradient-to-r from-amber-400/20 via-amber-500/15 to-white/10 border border-amber-300/45 backdrop-blur-md"
            >
              <div className="w-11 h-11 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 shadow-md">
                <Baby className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                  ★ Plus Exclusivo en Ica
                </span>
                <p className="text-sm font-bold text-white leading-snug">
                  Espacio Inclusivo de Cuidado Infantil (menores de 5 años)
                </p>
                <p className="text-xs text-blue-100/90 mt-0.5">
                  Estudia con tranquilidad mientras cuidamos a tus pequeños. ¡Un beneficio que otros CETPRO no ofrecen!
                </p>
              </div>
            </motion.a>

            {/* Píldoras informativas rápidas */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-blue-100/90"
            >
              <div className="inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                <span>Enseñanza pública gratuita • Módulos semestrales</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.institution.shortAddress}</span>
              </div>
            </motion.div>
          </div>

          {/* Tarjeta Flotante Destacada en Desktop con Enfoque Resaltante en Cuidado Infantil */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: 'easeOut' }}
            className="hidden lg:block lg:col-span-5"
          >
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="relative rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-7 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-300/30">
                  Admisión Abierta
                </span>
                <span className="text-xs font-medium text-blue-200">
                  Cód. Modular {SITE_CONFIG.institution.modularCode}
                </span>
              </div>

              <h2 className="text-xl font-bold text-white leading-snug">
                Aprende haciendo desde el primer día en talleres equipados
              </h2>
              <p className="mt-2.5 text-sm text-blue-100/85 leading-relaxed">
                Desarrolla competencias técnicas, de empleabilidad y emprendimiento con respaldo
                oficial del Ministerio de Educación.
              </p>

              {/* BLOQUE DESTACADO DIFERENCIAL: CUIDADO INFANTIL */}
              <motion.a
                href="#cuidado-infantil"
                whileHover={{ scale: 1.02 }}
                className="mt-5 block rounded-2xl p-4 bg-gradient-to-br from-amber-400/25 via-amber-500/15 to-amber-300/10 border-2 border-amber-300/60 shadow-glow transition-all"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 shadow-md">
                    <Baby className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">
                      <HeartHandshake className="w-3 h-3" aria-hidden="true" />
                      <span>¡Plus Exclusivo del CETPRO!</span>
                    </div>
                    <h3 className="text-base font-extrabold text-white leading-snug">
                      Espacio Inclusivo de Cuidado Infantil
                    </h3>
                    <p className="mt-1 text-xs text-amber-100/95 leading-relaxed">
                      Ambiente seguro y gratuito para hijos <strong className="text-white underline decoration-amber-300">menores de 5 años</strong> mientras estudias. ¡Una ventaja única frente a otros CETPRO que no admiten ingreso con niños!
                    </p>
                  </div>
                </div>
              </motion.a>

              <ul className="mt-5 space-y-2.5 text-sm text-blue-50">
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                  <span>Certificación modular oficial al culminar</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                  <span>Ferias productivas y prácticas en empresas aliadas</span>
                </li>
              </ul>

              <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between text-xs text-blue-200">
                <span>1,024 horas efectivas / año</span>
                <a
                  href="#admision"
                  className="font-bold text-amber-300 hover:text-amber-200 underline underline-offset-4"
                >
                  Ver pasos de matrícula →
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Indicador sutil de desplazamiento */}
      <motion.a
        href="#trayectoria"
        aria-label="Desplazarse hacia los indicadores institucionales"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 0.8, duration: 0.5 },
          y: { repeat: Infinity, duration: 2.2, ease: 'easeInOut' },
        }}
        className="hidden sm:inline-flex absolute bottom-6 left-1/2 -translate-x-1/2 z-10 items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white/85 backdrop-blur-sm transition-colors"
      >
        <ChevronDown className="w-5 h-5" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
