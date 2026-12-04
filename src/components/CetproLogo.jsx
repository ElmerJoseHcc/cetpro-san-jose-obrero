import React from 'react';
import { motion } from 'framer-motion';

/**
 * Escudo vectorial institucional inspirado en el emblema oficial del CETPRO "San José Obrero":
 * Engranaje azul profundo de 12 dientes (#0B3B8C), anillo blanco con leyenda institucional
 * y medallón central con lirio/herramienta simbólica de San José Obrero.
 */
export default function CetproLogo({ className = 'w-11 h-11', animated = true }) {
  const teeth = Array.from({ length: 12 }, (_, idx) => idx * 30);

  return (
    <motion.div
      whileHover={animated ? { rotate: 15, scale: 1.05 } : undefined}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm" fill="none">
        <defs>
          <linearGradient id="cetproGearBlue" x1="10" y1="10" x2="110" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0B3B8C" />
            <stop offset="100%" stopColor="#1E3A8A" />
          </linearGradient>
          <linearGradient id="cetproGoldAccent" x1="35" y1="35" x2="85" y2="85" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          <path id="topArc" d="M 27,60 A 33,33 0 1,1 93,60" />
        </defs>

        {/* 12 dientes del engranaje institucional */}
        <g fill="url(#cetproGearBlue)">
          {teeth.map((angle) => (
            <rect
              key={angle}
              x="51.5"
              y="3"
              width="17"
              height="16"
              rx="2.5"
              transform={`rotate(${angle} 60 60)`}
            />
          ))}
          <circle cx="60" cy="60" r="46" />
        </g>

        {/* Anillo blanco institucional */}
        <circle cx="60" cy="60" r="36.5" fill="#FFFFFF" />
        <circle cx="60" cy="60" r="35.5" stroke="#CBD5E1" strokeWidth="0.75" />

        {/* Texto curvo superior */}
        <text
          fill="#0B3B8C"
          fontSize="4.7"
          fontWeight="800"
          letterSpacing="0.45"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
        >
          <textPath href="#topArc" startOffset="50%" textAnchor="middle">
            CENTRO DE EDUCACIÓN TÉCNICO PRODUCTIVA
          </textPath>
        </text>

        {/* Medallón central ovalado */}
        <ellipse
          cx="60"
          cy="58"
          rx="17"
          ry="20"
          fill="#EFF6FF"
          stroke="url(#cetproGoldAccent)"
          strokeWidth="1.8"
        />

        {/* Símbolo estilizado: Lirio de San José + Iniciales SJO */}
        <path
          d="M60 43 C58 47, 55 49, 55 52 C55 54.5, 57.2 56, 60 56 C62.8 56, 65 54.5, 65 52 C65 49, 62 47, 60 43 Z"
          fill="url(#cetproGoldAccent)"
        />
        <path
          d="M60 47 C56 49, 52 48.5, 51 51 C50.5 52.8, 53 55, 57 55.2 M60 47 C64 49, 68 48.5, 69 51 C69.5 52.8, 67 55, 63 55.2"
          stroke="#0B3B8C"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <text
          x="60"
          y="69"
          textAnchor="middle"
          fill="#0B3B8C"
          fontSize="10.5"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
        >
          SJO
        </text>

        {/* Leyenda inferior */}
        <text
          x="60"
          y="88.5"
          textAnchor="middle"
          fill="#07255B"
          fontSize="5.2"
          fontWeight="800"
          letterSpacing="0.4"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
        >
          SAN JOSÉ OBRERO
        </text>
      </svg>
    </motion.div>
  );
}
