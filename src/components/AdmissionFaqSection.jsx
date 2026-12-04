import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Compass,
  FileCheck2,
  Sparkles,
  ChevronDown,
  HelpCircle,
  ArrowRight,
  ChevronsUpDown,
} from 'lucide-react';
import { ADMISSION_STEPS, FAQ_DATA } from '../data/cetproData';

const STEP_ICONS = {
  Compass,
  FileCheck2,
  Sparkles,
};

export default function AdmissionFaqSection() {
  const [openIds, setOpenIds] = useState([FAQ_DATA[0].id]);
  const prefersReducedMotion = useReducedMotion();

  const allExpanded = openIds.length === FAQ_DATA.length;

  const toggleItem = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(FAQ_DATA.map((item) => item.id));
    }
  };

  return (
    <section
      id="admision"
      aria-labelledby="admission-heading"
      className="py-16 sm:py-20 lg:py-28 bg-white dark:bg-slate-950 relative overflow-hidden transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Parte 1: Proceso de Admisión / Matrícula */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-cetpro-light dark:bg-blue-950/70 text-cetpro-blue dark:text-sky-300 border border-transparent dark:border-blue-800/50 text-xs font-bold uppercase tracking-widest mb-3">
            Matrícula Oportuna y Gratuita
          </span>
          <h2
            id="admission-heading"
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            Proceso de Admisión en 3 Simples Pasos
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Inscríbete de manera rápida y comienza a desarrollar competencias técnicas para el
            empleo o tu emprendimiento propio.
          </p>
        </motion.div>

        <div className="mt-12 relative">
          {/* Línea conectora en desktop */}
          <div
            className="hidden lg:block absolute top-14 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-blue-200 via-amber-300 to-blue-200 dark:from-blue-900 dark:via-amber-500/60 dark:to-blue-900"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7 relative z-10">
            {ADMISSION_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[step.icon] || Compass;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="group rounded-3xl bg-slate-50 dark:bg-slate-900 hover:bg-white dark:hover:bg-slate-900/95 p-6 sm:p-8 border border-slate-200/90 dark:border-slate-800 hover:border-cetpro-blue/40 dark:hover:border-sky-500/50 shadow-sm hover:shadow-card transition-all text-center flex flex-col items-center"
                >
                  <div className="relative mb-5">
                    <div className="w-16 h-16 rounded-2xl bg-cetpro-blue group-hover:bg-cetpro-navy text-white flex items-center justify-center shadow-lg transition-colors">
                      <Icon className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <span className="absolute -top-2.5 -right-2.5 px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold shadow-sm">
                      {step.step}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <motion.a
              href="#contacto"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-cetpro-blue hover:bg-cetpro-navy text-white font-bold text-sm sm:text-base shadow-md transition-colors w-full sm:w-auto min-h-[50px]"
            >
              <span>Separar mi vacante o pedir informes</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </motion.a>
          </div>
        </div>

        {/* Parte 2: Preguntas Frecuentes (Acordeón Animado Accesible) */}
        <div className="mt-20 sm:mt-24 max-w-4xl mx-auto" aria-labelledby="faq-heading">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-cetpro-blue dark:text-sky-400 text-xs font-bold uppercase tracking-widest mb-2">
                <HelpCircle className="w-4 h-4" aria-hidden="true" />
                <span>Resolvemos tus dudas</span>
              </div>
              <h2
                id="faq-heading"
                className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight"
              >
                Preguntas Frecuentes sobre Matrícula y Estudios
              </h2>
            </div>

            <button
              type="button"
              onClick={toggleAll}
              aria-expanded={allExpanded}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold transition-colors self-start sm:self-auto min-h-[44px]"
            >
              <ChevronsUpDown className="w-4 h-4 text-cetpro-blue dark:text-sky-400" aria-hidden="true" />
              <span>{allExpanded ? 'Contraer todas' : 'Expandir todas'}</span>
            </button>
          </div>

          <div className="space-y-3.5">
            {FAQ_DATA.map((faq, idx) => {
              const isOpen = openIds.includes(faq.id);
              const panelId = `${faq.id}-panel`;

              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'bg-blue-50/45 dark:bg-slate-900 border-cetpro-blue/40 dark:border-sky-500/50 shadow-sm'
                      : 'bg-white dark:bg-slate-900/60 border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <h3 className="m-0">
                    <button
                      type="button"
                      onClick={() => toggleItem(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full text-left px-4 sm:px-6 py-4 sm:py-5 flex items-center gap-3.5 rounded-2xl min-h-[56px]"
                    >
                      <motion.span
                        animate={{ rotate: isOpen ? 0 : -90 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-cetpro-blue text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-cetpro-blue dark:text-sky-400'
                        }`}
                        aria-hidden="true"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.span>
                      <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                        {faq.question}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        key="content"
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { height: 'auto', opacity: 1 }
                        }
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.26, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-6 pb-5 pt-1 sm:pl-[4.25rem] text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
