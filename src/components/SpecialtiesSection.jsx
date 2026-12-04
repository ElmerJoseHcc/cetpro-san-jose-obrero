import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Scissors,
  Shirt,
  Monitor,
  ChefHat,
  Palette,
  Briefcase,
  Clock,
  Award,
  Check,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { SPECIALTIES_DATA } from '../data/cetproData';
import { getWhatsAppUrl } from '../config/siteConfig';

const SPECIALTY_ICONS = {
  Scissors,
  Shirt,
  Monitor,
  ChefHat,
  Palette,
  Briefcase,
};

export default function SpecialtiesSection({ onSelectSpecialty }) {
  const [imageErrors, setImageErrors] = useState({});

  const handleImageError = (id) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  const handleInquireClick = (specialtyTitle) => {
    if (onSelectSpecialty) {
      onSelectSpecialty(specialtyTitle);
    }
  };

  return (
    <section
      id="especialidades"
      aria-labelledby="specialties-heading"
      className="py-16 sm:py-20 lg:py-28 bg-slate-900 dark:bg-[#050B18] text-white relative overflow-hidden transition-colors"
    >
      {/* Luces decorativas institucionales */}
      <div
        className="absolute top-0 left-1/4 w-96 h-96 bg-cetpro-blue/35 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-widest mb-4">
              <Award className="w-4 h-4" aria-hidden="true" />
              Oferta Formativa Modular
            </span>
            <h2
              id="specialties-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white"
            >
              Especialidades y Programas de Estudio
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Carreras técnicas cortas, 100% prácticas y alineadas a la demanda productiva de Ica,
              con{' '}
              <strong className="text-amber-300 font-semibold">
                Certificación Modular Oficial a nombre del Ministerio de Educación
              </strong>
              .
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm px-5 py-4 text-sm text-slate-200 max-w-full lg:max-w-sm">
            <p className="font-bold text-amber-300">¿Cómo funciona la formación modular?</p>
            <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
              Cada módulo desarrolla competencias específicas para emplearte rápidamente o iniciar
              tu propio negocio.
            </p>
          </div>
        </motion.div>

        {/* Grid de Especialidades */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {SPECIALTIES_DATA.map((item, idx) => {
            const IconComponent = SPECIALTY_ICONS[item.icon] || Briefcase;
            const hasImgError = imageErrors[item.id];

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                whileHover={{ y: -7 }}
                className="group rounded-3xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 overflow-hidden shadow-xl border border-white/10 dark:border-slate-800 hover:border-amber-400/70 dark:hover:border-amber-400/70 transition-all flex flex-col"
              >
                {/* Cabecera Visual de la Tarjeta */}
                <div className="relative h-52 overflow-hidden bg-gradient-to-br from-cetpro-navy via-cetpro-blue to-sky-700">
                  {!hasImgError ? (
                    <img
                      src={item.image}
                      alt={`Taller de ${item.title} en CETPRO San José Obrero`}
                      loading="lazy"
                      onError={() => handleImageError(item.id)}
                      width="600"
                      height="400"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/30">
                      <IconComponent className="w-20 h-20" aria-hidden="true" />
                    </div>
                  )}

                  <div
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Badge superior */}
                  <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-cetpro-navy/85 text-white backdrop-blur-md border border-white/15">
                      {item.category}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-400 text-slate-950 shadow-sm">
                      {item.badge}
                    </span>
                  </div>

                  {/* Ícono flotante */}
                  <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between gap-2 text-white">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-200 min-w-0">
                      <Clock className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.duration}</span>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 text-cetpro-blue dark:text-amber-300 shadow-md flex items-center justify-center group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors shrink-0">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                {/* Cuerpo de la Tarjeta */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-cetpro-blue dark:group-hover:text-amber-300 transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Módulos referenciales */}
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Módulos formativos ({item.hours}):
                    </p>
                    <ul className="space-y-1.5">
                      {item.modules.map((mod) => (
                        <li
                          key={mod}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                        >
                          <Check
                            className="w-4 h-4 text-cetpro-blue dark:text-sky-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{mod}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Certificación Oficial */}
                  <div className="mt-5 px-3.5 py-2.5 rounded-xl bg-blue-50/90 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-800/60 flex items-center gap-2.5">
                    <Award className="w-4 h-4 text-cetpro-blue dark:text-amber-300 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-bold text-cetpro-navy dark:text-blue-100">
                      {item.certification}
                    </span>
                  </div>

                  {/* Acciones */}
                  <div className="mt-5 flex items-center gap-2.5">
                    <a
                      href="#contacto"
                      onClick={() => handleInquireClick(item.title)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-cetpro-blue hover:bg-cetpro-navy text-white text-sm font-bold transition-colors min-h-[46px]"
                    >
                      <span>Solicitar informes</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={getWhatsAppUrl(
                        `Hola, deseo información sobre la especialidad de ${item.title} en el CETPRO San José Obrero.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Consultar por WhatsApp sobre ${item.title}`}
                      className="inline-flex items-center justify-center w-12 h-[46px] rounded-xl bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-500 text-emerald-700 dark:text-emerald-300 hover:text-white border border-emerald-200 dark:border-emerald-800 transition-colors shrink-0"
                    >
                      <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
