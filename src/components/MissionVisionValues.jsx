import React from 'react';
import { motion } from 'framer-motion';
import {
  Target,
  Eye,
  CheckCircle2,
  HeartHandshake,
  ShieldCheck,
  TrendingUp,
  Sparkles,
} from 'lucide-react';
import { MISSION_VISION, VALUES_DATA } from '../data/cetproData';

const VALUE_ICONS = {
  CheckCircle2,
  HeartHandshake,
  ShieldCheck,
  TrendingUp,
  Sparkles,
};

export default function MissionVisionValues() {
  return (
    <section
      id="mision-vision"
      aria-labelledby="mvv-heading"
      className="py-16 sm:py-20 lg:py-28 bg-white dark:bg-slate-950 relative overflow-hidden transition-colors"
    >
      {/* Decoración sutil superior */}
      <div
        className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado de Sección */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-cetpro-light dark:bg-blue-950/70 text-cetpro-blue dark:text-sky-300 border border-transparent dark:border-blue-800/50 text-xs font-bold uppercase tracking-widest mb-3">
            Horizonte Institucional
          </span>
          <h2
            id="mvv-heading"
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            Nuestra Misión, Visión y Valores
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Principios que guían nuestra labor pedagógica y formativa hacia la excelencia técnica,
            la inclusión social y el desarrollo sostenible en la región Ica.
          </p>
        </motion.div>

        {/* Tarjetas de Misión y Visión */}
        <div className="mt-12 grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* Misión */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            whileHover={{ y: -6 }}
            className="group relative rounded-3xl p-7 sm:p-10 bg-gradient-to-br from-cetpro-navy via-cetpro-blue to-cetpro-royal text-white shadow-card overflow-hidden border border-blue-800/40"
          >
            <div
              className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-white/10 blur-2xl group-hover:bg-amber-400/20 transition-colors duration-500"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center text-amber-300">
                  <Target className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-widest text-amber-300 font-bold block">
                    Propósito Actual
                  </span>
                  <h3 className="text-2xl font-extrabold text-white">Nuestra Misión</h3>
                </div>
              </div>

              <blockquote className="text-base sm:text-lg text-blue-50/95 leading-relaxed font-normal">
                “{MISSION_VISION.mission}”
              </blockquote>
            </div>
          </motion.article>

          {/* Visión */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            whileHover={{ y: -6 }}
            className="group relative rounded-3xl p-7 sm:p-10 bg-slate-50 dark:bg-slate-900 border-2 border-slate-200/80 dark:border-slate-800 hover:border-cetpro-amber/60 dark:hover:border-amber-400/60 shadow-soft transition-colors overflow-hidden"
          >
            <div
              className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-amber-400/10 blur-2xl group-hover:bg-cetpro-blue/10 transition-colors duration-500"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-cetpro-blue text-white flex items-center justify-center shadow-md">
                  <Eye className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-widest text-cetpro-gold dark:text-amber-400 font-bold block">
                    Proyección al 2027
                  </span>
                  <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    Nuestra Visión
                  </h3>
                </div>
              </div>

              <blockquote className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                “{MISSION_VISION.vision}”
              </blockquote>
            </div>
          </motion.article>
        </div>

        {/* 5 Tarjetas de Valores Institucionales (sin Sello SJO 01..05) */}
        <div className="mt-14 sm:mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                Valores y Actitudes que Practicamos
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-1">
                Pilares éticos presentes en cada aula-taller y actividad de nuestra comunidad.
              </p>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-cetpro-blue dark:text-sky-300 bg-cetpro-light dark:bg-blue-950/70 border border-transparent dark:border-blue-800/50 px-3.5 py-1.5 rounded-full self-start sm:self-auto">
              5 Valores Institucionales
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {VALUES_DATA.map((val, idx) => {
              const IconComponent = VALUE_ICONS[val.icon] || CheckCircle2;
              return (
                <motion.div
                  key={val.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  whileHover={{ y: -6, scale: 1.015 }}
                  className="group rounded-2xl p-6 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-cetpro-blue/45 dark:hover:border-sky-500/50 shadow-sm hover:shadow-card transition-all flex flex-col"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${val.accent} text-white flex items-center justify-center shadow-md mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <IconComponent className="w-6 h-6" aria-hidden="true" />
                  </div>

                  <h4 className="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-cetpro-blue dark:group-hover:text-sky-300 transition-colors">
                    {val.title}
                  </h4>

                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {val.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
