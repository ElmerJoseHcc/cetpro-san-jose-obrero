import React from 'react';
import { motion } from 'framer-motion';
import {
  Rocket,
  Store,
  Heart,
  Handshake,
  BadgeCheck,
  Baby,
  CalendarDays,
  Sparkles,
} from 'lucide-react';
import { INSTITUTIONAL_BENEFITS } from '../data/cetproData';

const BENEFIT_ICONS = {
  Rocket,
  Store,
  Heart,
  Handshake,
  BadgeCheck,
  Baby,
};

const KEY_DATES = [
  { date: 'Marzo y Agosto', event: 'Inicio del I y II Semestre Académico' },
  { date: '01 de Mayo', event: 'Fiesta Patronal San José Obrero' },
  { date: '14 de Junio', event: 'Aniversario Institucional del CETPRO' },
  { date: 'Julio y Noviembre', event: 'I y II Día del Emprendimiento' },
  { date: 'Setiembre', event: 'Semana Técnica y Exposición de Proyectos' },
  { date: 'Diciembre', event: 'Clausura y Ceremonia de Graduación' },
];

export default function InstitutionalLifeSection() {
  return (
    <section
      id="actividades"
      aria-labelledby="activities-heading"
      className="py-16 sm:py-20 lg:py-28 bg-slate-50 dark:bg-slate-900/50 relative overflow-hidden transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-transparent dark:border-amber-800/50 text-xs font-bold uppercase tracking-widest mb-3">
            ¿Por qué elegirnos?
          </span>
          <h2
            id="activities-heading"
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            Vida Institucional y Beneficios para tu Futuro
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Más que clases teóricas, vivirás experiencias reales de producción, innovación,
            proyección comunitaria y conexión directa con el entorno empresarial de Ica.
          </p>
        </motion.div>

        {/* Tarjetas de Beneficios y Actividades */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INSTITUTIONAL_BENEFITS.map((item, idx) => {
            const Icon = BENEFIT_ICONS[item.icon] || Rocket;
            const isFeatured = Boolean(item.featured);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                whileHover={{ y: -6 }}
                className={`group rounded-3xl p-6 sm:p-7 transition-all relative overflow-hidden ${
                  isFeatured
                    ? 'bg-gradient-to-br from-amber-50 via-white to-blue-50 dark:from-amber-950/35 dark:via-slate-900 dark:to-blue-950/35 border-2 border-amber-400 dark:border-amber-500/80 shadow-card'
                    : 'bg-white dark:bg-slate-900 border border-slate-200/85 dark:border-slate-800 hover:border-cetpro-blue/40 dark:hover:border-sky-500/50 shadow-sm hover:shadow-card'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-300 ${
                      isFeatured
                        ? 'bg-amber-400 text-slate-950 shadow-md'
                        : 'bg-cetpro-light dark:bg-blue-950/70 group-hover:bg-cetpro-blue text-cetpro-blue dark:text-sky-300 group-hover:text-white'
                    }`}
                  >
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                      isFeatured
                        ? 'bg-cetpro-blue text-amber-300 shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-amber-50 dark:group-hover:bg-amber-950/60 group-hover:text-amber-700 dark:group-hover:text-amber-300'
                    }`}
                  >
                    {isFeatured && <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />}
                    <span>{item.period}</span>
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-cetpro-blue dark:group-hover:text-sky-300 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Cinta de Hitos del Calendario Institucional */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-12 sm:mt-14 rounded-3xl bg-gradient-to-r from-cetpro-navy via-cetpro-blue to-cetpro-royal p-6 sm:p-9 text-white shadow-card border border-blue-800/40"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/15">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
                <CalendarDays className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">
                  Calendario de Actividades Institucionales
                </h3>
                <p className="text-xs sm:text-sm text-blue-100/85">
                  176 días lectivos y 1,024 horas efectivas distribuidas en dos semestres formativos
                </p>
              </div>
            </div>
            <a
              href="#contacto"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 text-amber-300 text-xs sm:text-sm font-bold border border-white/20 transition-colors self-start md:self-auto"
            >
              Consultar próximo inicio →
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {KEY_DATES.map((milestone) => (
              <div
                key={milestone.event}
                className="rounded-2xl bg-white/8 hover:bg-white/14 border border-white/10 px-4 py-3.5 transition-colors"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300 block">
                  {milestone.date}
                </span>
                <span className="text-sm font-semibold text-white mt-0.5 block">
                  {milestone.event}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
