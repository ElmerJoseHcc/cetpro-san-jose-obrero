import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  UserCheck,
  Baby,
  Leaf,
  FileBadge,
  ShieldCheck,
  MapPin,
  Sparkles,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import CetproLogo from './CetproLogo';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';

export default function AboutSection() {
  const { institution } = SITE_CONFIG;

  return (
    <section
      id="nosotros"
      aria-labelledby="about-heading"
      className="py-16 sm:py-20 lg:py-28 bg-slate-50 dark:bg-slate-900/50 bg-institutional-grid relative overflow-hidden transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Columna Visual */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-card border-4 border-white dark:border-slate-800">
              <img
                src="/images/feria-proyectos.jpg"
                alt="Feria de proyectos y comunidad educativa del CETPRO San José Obrero en Subtanjalla, Ica"
                loading="lazy"
                width="800"
                height="600"
                className="w-full h-72 sm:h-[430px] object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-cetpro-navy/85 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-slate-950 mb-2">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  Subtanjalla • Ica, Perú
                </span>
                <p className="text-sm sm:text-base font-semibold leading-snug text-white/95">
                  Comunidad educativa comprometida con la excelencia técnica y el emprendimiento regional.
                </p>
              </div>
            </div>

            {/* Sello flotante con Escudo Institucional */}
            <motion.div
              whileHover={{ scale: 1.03, y: -3 }}
              className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-6 bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-card border border-slate-200/90 dark:border-slate-700 flex items-center gap-3.5 max-w-full sm:max-w-xs"
            >
              <CetproLogo className="w-14 h-14" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-cetpro-blue dark:text-sky-300">
                  Trayectoria Oficial
                </p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Desde 1989 al servicio de Ica
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {institution.creationRdr}
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Columna de Contenido Institucional */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            {/* Códigos Oficiales en Badge Discreto */}
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200/80 dark:border-blue-800/60 text-xs font-semibold text-cetpro-blue dark:text-sky-300 mb-4">
              <FileBadge className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                Código de Local: <strong className="font-extrabold">{institution.localCode}</strong>
              </span>
              <span className="text-blue-300 dark:text-blue-700">|</span>
              <span>
                Código Modular: <strong className="font-extrabold">{institution.modularCode}</strong>
              </span>
            </div>

            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight"
            >
              Quiénes Somos:{' '}
              <span className="text-cetpro-blue dark:text-sky-400">
                Identidad y Vocación Técnico-Productiva
              </span>
            </h2>

            <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              El <strong className="text-slate-900 dark:text-white font-bold">{institution.fullName}</strong>{' '}
              es una institución pública de modalidad{' '}
              <strong className="text-slate-800 dark:text-slate-100">Técnico-Productiva</strong>,
              perteneciente a la{' '}
              <strong className="text-cetpro-blue dark:text-sky-300">{institution.dre}</strong> y a la{' '}
              <strong className="text-cetpro-blue dark:text-sky-300">{institution.ugel}</strong>,
              ubicada en Las Colinas de Fonavi La Angostura Q 2 (Q, 11004), distrito de Subtanjalla.
            </p>

            <p className="mt-3.5 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Creado mediante{' '}
              <span className="font-semibold text-slate-800 dark:text-slate-100">
                {institution.creationRdr}
              </span>{' '}
              y convertido a CETPRO por{' '}
              <span className="font-semibold text-slate-800 dark:text-slate-100">
                {institution.conversionRdr}
              </span>
              , formamos jóvenes y adultos bajo los Lineamientos Académicos Generales del MINEDU y
              el Catálogo Nacional de la Oferta Formativa (CNOF), articulando la enseñanza práctica
              con el sector productivo local y regional.
            </p>

            {/* Tarjeta de Dirección Institucional */}
            <motion.div
              whileHover={{ y: -3 }}
              className="mt-6 rounded-2xl bg-white dark:bg-slate-900 p-5 border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-cetpro-blue text-white flex items-center justify-center shrink-0">
                  <UserCheck className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-cetpro-blue dark:text-sky-400">
                    Dirección Institucional
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                    {institution.director}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    Directora del {institution.shortName} • Gestión centrada en los aprendizajes
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold self-start sm:self-center">
                <Building2 className="w-4 h-4 text-cetpro-blue dark:text-sky-400" aria-hidden="true" />
                <span>Gestión Pública MINEDU</span>
              </div>
            </motion.div>

            {/* Compromiso Ambiental */}
            <motion.div
              whileHover={{ y: -3 }}
              className="mt-4 rounded-2xl bg-white dark:bg-slate-900 p-5 border border-slate-200/85 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-600/60 shadow-sm transition-colors flex items-start gap-3.5"
            >
              <div className="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
                <Leaf className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Compromiso Ambiental y Escuela Segura
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Ejecutamos nuestro Plan Ambiental Integrado y de Gestión de Riesgo anual,
                  promoviendo talleres ecoeficientes, saludables y sostenibles en Ica.
                </p>
              </div>
            </motion.div>

            <div className="mt-4 inline-flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck className="w-4 h-4 text-cetpro-blue dark:text-sky-400 shrink-0" aria-hidden="true" />
              <span>
                Concordado con la Ley General de Educación N° 28044 y R.V.M. N° 188-2020-MINEDU.
              </span>
            </div>
          </motion.div>
        </div>

        {/* BANNER PROTAGÓNICO: ESPACIO INCLUSIVO DE CUIDADO INFANTIL (PLUS DIFERENCIAL) */}
        <motion.div
          id="cuidado-infantil"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-14 sm:mt-16 relative rounded-3xl overflow-hidden bg-gradient-to-r from-cetpro-navy via-cetpro-blue to-[#1E3A8A] text-white p-6 sm:p-10 lg:p-12 shadow-card border-2 border-amber-400/60"
        >
          {/* Brillo decorativo cálido */}
          <div
            className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-amber-400/20 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold uppercase tracking-wider shadow-sm mb-4">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Nuestro Gran Plus Diferenciador en Ica</span>
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                Espacio Inclusivo de Cuidado Infantil:{' '}
                <span className="text-amber-300">
                  ¡Ser mamá o papá no detiene tu carrera técnica!
                </span>
              </h3>

              <p className="mt-4 text-base sm:text-lg text-blue-100/95 leading-relaxed">
                Sabemos que muchos otros CETPRO e institutos no permiten asistir con niños pequeños,
                limitando tus oportunidades de superación. En el{' '}
                <strong className="text-white">CETPRO “San José Obrero”</strong> marcamos la
                diferencia: contamos con un{' '}
                <strong className="text-amber-300">
                  ambiente adecuado, cálido y seguro para el cuidado y atención de hijos menores de
                  5 años
                </strong>{' '}
                de nuestras estudiantes mientras reciben sus clases prácticas.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-sm">
                <div className="flex items-center gap-2.5 bg-white/10 border border-white/15 rounded-xl px-4 py-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
                  <span className="font-semibold text-white">Ambiente implementado y acogedor</span>
                </div>
                <div className="flex items-center gap-2.5 bg-white/10 border border-white/15 rounded-xl px-4 py-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
                  <span className="font-semibold text-white">Cero barreras para madres jóvenes</span>
                </div>
                <div className="flex items-center gap-2.5 bg-white/10 border border-white/15 rounded-xl px-4 py-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
                  <span className="font-semibold text-white">Apoyo real a tu culminación modular</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center lg:items-end">
              <div className="rounded-3xl bg-white/12 backdrop-blur-md border border-amber-300/40 p-6 w-full max-w-sm text-left">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-14 h-14 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 shadow-lg">
                    <Baby className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider font-extrabold text-amber-300 block">
                      Beneficio Gratuito
                    </span>
                    <span className="text-lg font-extrabold text-white">
                      Cuidado para menores de 5 años
                    </span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed mb-5">
                  Consulta disponibilidad y registra tu matrícula con total confianza para este
                  semestre académico.
                </p>
                <a
                  href={getWhatsAppUrl(
                    'Hola, deseo información sobre la matrícula y el beneficio del Espacio Inclusivo de Cuidado Infantil en el CETPRO San José Obrero.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm shadow-md transition-colors"
                >
                  <span>Consultar este beneficio</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
