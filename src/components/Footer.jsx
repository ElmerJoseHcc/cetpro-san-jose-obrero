import React from 'react';
import { MapPin, Phone, Facebook, MessageCircle, FileBadge, ArrowUp, Mail } from 'lucide-react';
import CetproLogo from './CetproLogo';
import { NAV_LINKS } from '../data/cetproData';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';

export default function Footer() {
  const { institution, contact } = SITE_CONFIG;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-cetpro-navy text-blue-100 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Columna 1: Identidad */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <CetproLogo className="w-13 h-13" animated={false} />
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-300 block">
                  {institution.dre} • {institution.ugel}
                </span>
                <span className="text-xl font-extrabold text-white block">
                  {institution.shortName}
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm text-blue-100/80 leading-relaxed max-w-md">
              Institución pública de Educación Técnico-Productiva con más de 36 años formando
              jóvenes y adultos competentes, emprendedores e inclusivos para el desarrollo de Ica y
              del Perú. Directora: <strong className="text-white">{institution.director}</strong>.
            </p>

            {/* Resoluciones y Códigos Oficiales */}
            <div className="mt-5 flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/8 border border-white/12 text-blue-100 font-medium">
                <FileBadge className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                Cód. Modular: <strong className="text-white">{institution.modularCode}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/8 border border-white/12 text-blue-100 font-medium">
                Cód. Local: <strong className="text-white">{institution.localCode}</strong>
              </span>
            </div>
            <p className="mt-2.5 text-xs text-blue-200/70">
              Creación: {institution.creationRdr} • Conversión a CETPRO: {institution.conversionRdr}
            </p>
          </div>

          {/* Columna 2: Enlaces Rápidos */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-amber-300 mb-4">
              Navegación Rápida
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-blue-100/85 hover:text-amber-300 transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400/70" aria-hidden="true" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#cuidado-infantil"
                  className="text-amber-300 hover:text-amber-200 font-semibold transition-colors inline-flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" aria-hidden="true" />
                  <span>Cuidado Infantil Inclusivo</span>
                </a>
              </li>
              <li>
                <a
                  href="#admision"
                  className="text-blue-100/85 hover:text-amber-300 transition-colors inline-flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400/70" aria-hidden="true" />
                  <span>Admisión y Preguntas Frecuentes</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Contacto y Sede */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-amber-300 mb-4">
              Sede y Contacto Oficial
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-1" aria-hidden="true" />
                <a
                  href={contact.googleMapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-100/85 hover:text-white leading-relaxed transition-colors"
                >
                  {institution.address} (Plus Code: {contact.location.plusCode})
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                <a
                  href={contact.phoneHref}
                  className="text-blue-100/85 hover:text-white transition-colors"
                >
                  {contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-100/85 hover:text-emerald-300 transition-colors"
                >
                  WhatsApp: {contact.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                <a
                  href={contact.emailHref}
                  className="text-blue-100/85 hover:text-amber-200 transition-colors break-all"
                >
                  {contact.institutionalEmail}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Facebook className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
                <a
                  href={contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-100/85 hover:text-sky-300 transition-colors"
                >
                  Facebook Oficial CETPRO San José Obrero
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Barra Inferior */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-200/75 sm:pr-44">
          <p className="text-center sm:text-left">
            © {currentYear} <strong className="text-white">{institution.fullName}</strong>. Todos
            los derechos reservados.
          </p>

          <a
            href="#inicio"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/8 hover:bg-white/15 text-white font-semibold transition-colors"
          >
            <span>Volver arriba</span>
            <ArrowUp className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
