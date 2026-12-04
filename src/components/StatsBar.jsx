import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate, useReducedMotion } from 'framer-motion';
import { Award, Users, GraduationCap, Wrench } from 'lucide-react';
import { STATS_DATA } from '../data/cetproData';

const ICON_MAP = {
  Award,
  Users,
  GraduationCap,
  Wrench,
};

function AnimatedCounter({ value, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return undefined;

    if (prefersReducedMotion) {
      setDisplayValue(value);
      return undefined;
    }

    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, value, prefersReducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

export default function StatsBar() {
  return (
    <section
      id="trayectoria"
      aria-label="Indicadores de trayectoria institucional"
      className="relative z-20 -mt-8 sm:-mt-14 pb-8 sm:pb-10 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="rounded-3xl bg-white dark:bg-slate-900 shadow-card border border-slate-200/80 dark:border-slate-800 p-5 sm:p-8 lg:p-10 transition-colors"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
            {STATS_DATA.map((stat, idx) => {
              const IconComponent = ICON_MAP[stat.icon] || Award;
              return (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: 'easeOut' }}
                  whileHover={{ y: -5 }}
                  className="group relative rounded-2xl p-5 bg-slate-50/80 dark:bg-slate-800/60 hover:bg-gradient-to-br hover:from-blue-50/90 hover:to-white dark:hover:from-blue-950/60 dark:hover:to-slate-800 border border-slate-200/70 dark:border-slate-700/70 hover:border-cetpro-blue/35 dark:hover:border-sky-500/45 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-11 h-11 rounded-xl bg-cetpro-blue/10 dark:bg-sky-500/15 group-hover:bg-cetpro-blue text-cetpro-blue dark:text-sky-300 group-hover:text-white flex items-center justify-center transition-colors duration-300">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="h-1.5 w-8 rounded-full bg-amber-400/70 group-hover:w-12 group-hover:bg-amber-500 transition-all duration-300" />
                  </div>

                  <div className="text-3xl sm:text-4xl font-extrabold text-cetpro-navy dark:text-white tracking-tight">
                    <AnimatedCounter
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  </div>

                  <h3 className="mt-1.5 text-base font-bold text-slate-800 dark:text-slate-100">
                    {stat.label}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {stat.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
