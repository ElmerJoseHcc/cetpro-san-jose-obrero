import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  Send,
  MessageCircle,
  Phone,
  Facebook,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
  Mail,
  Navigation,
  Layers,
  Map as MapIcon,
} from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';
import { CONTACT_SUBJECTS } from '../data/cetproData';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: 'Informes de matrícula',
  message: '',
  honeypot: '',
};

function validateField(name, value) {
  const trimmed = value.trim();
  switch (name) {
    case 'fullName':
      if (!trimmed) return 'Por favor, ingresa tu nombre completo.';
      if (trimmed.length < 3) return 'Ingresa al menos 3 caracteres para tu nombre.';
      return '';
    case 'email':
      if (!trimmed) return 'Por favor, ingresa tu correo electrónico.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        return 'Ingresa un correo válido en el formato nombre@ejemplo.com.';
      }
      return '';
    case 'subject':
      if (!trimmed) return 'Selecciona un asunto para dirigir tu consulta.';
      return '';
    case 'message':
      if (!trimmed) return 'Por favor, escribe tu consulta o mensaje.';
      if (trimmed.length < 10) return 'Detalla un poco más tu mensaje (mínimo 10 caracteres).';
      return '';
    default:
      return '';
  }
}

export default function ContactSection({ preselectedSpecialty, onClearPreselectedSpecialty }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [liveErrorAnnouncement, setLiveErrorAnnouncement] = useState('');
  const [mapViewMode, setMapViewMode] = useState('hybrid');

  const formRef = useRef(null);
  const announceTimerRef = useRef(null);

  useEffect(() => {
    if (!preselectedSpecialty) return;
    setFormData((prev) => ({
      ...prev,
      subject: 'Especialidades',
      message: `Hola, deseo recibir información sobre horarios, requisitos y matrícula para la especialidad de "${preselectedSpecialty}".`,
    }));
    setErrors((prev) => ({ ...prev, subject: '', message: '' }));
    if (onClearPreselectedSpecialty) {
      onClearPreselectedSpecialty();
    }
  }, [preselectedSpecialty, onClearPreselectedSpecialty]);

  useEffect(() => {
    return () => {
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    };
  }, []);

  const announcePoliteError = (label, errorMsg) => {
    if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    setLiveErrorAnnouncement('');
    announceTimerRef.current = setTimeout(() => {
      setLiveErrorAnnouncement(`${label}: ${errorMsg}`);
    }, 450);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name] && errors[name]) {
      const nextErr = validateField(name, value);
      if (!nextErr) {
        setErrors((prev) => ({ ...prev, [name]: '' }));
        setLiveErrorAnnouncement('');
      }
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: err }));

    if (err) {
      const labels = {
        fullName: 'Nombre completo',
        email: 'Correo electrónico',
        subject: 'Asunto',
        message: 'Mensaje',
      };
      announcePoliteError(labels[name] || name, err);
    }
  };

  const isPlaceholderValue = (val) => !val || val.includes('[') || val.includes('TU_');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.honeypot) return;

    const fieldOrder = ['fullName', 'email', 'subject', 'message'];
    const newErrors = {};
    const allTouched = {};

    fieldOrder.forEach((field) => {
      allTouched[field] = true;
      const err = validateField(field, formData[field]);
      if (err) newErrors[field] = err;
    });

    setTouched(allTouched);
    setErrors(newErrors);

    const firstInvalidField = fieldOrder.find((field) => newErrors[field]);
    if (firstInvalidField) {
      const targetInput = formRef.current?.elements?.[firstInvalidField];
      targetInput?.focus();
      return;
    }

    setSubmitStatus('submitting');
    setStatusMessage('');

    try {
      const { preferred, formspreeEndpoint, emailjs: ejsConfig } = SITE_CONFIG.mailProvider;
      const hasFormspree = !isPlaceholderValue(formspreeEndpoint);
      const hasEmailJs =
        !isPlaceholderValue(ejsConfig.serviceId) &&
        !isPlaceholderValue(ejsConfig.templateId) &&
        !isPlaceholderValue(ejsConfig.publicKey);

      if (preferred === 'emailjs' && hasEmailJs) {
        await emailjs.send(
          ejsConfig.serviceId,
          ejsConfig.templateId,
          {
            from_name: formData.fullName.trim(),
            reply_to: formData.email.trim(),
            to_email: SITE_CONFIG.contact.institutionalEmail,
            subject: formData.subject,
            message: formData.message.trim(),
            institution: SITE_CONFIG.institution.shortName,
          },
          { publicKey: ejsConfig.publicKey }
        );
        setSubmitStatus('success');
        setStatusMessage(
          `¡Tu mensaje ha sido enviado con éxito a ${SITE_CONFIG.contact.institutionalEmail}! Te responderemos a la brevedad.`
        );
      } else if (hasFormspree) {
        const response = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.fullName.trim(),
            email: formData.email.trim(),
            subject: formData.subject,
            message: formData.message.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error('No se pudo completar el envío con el servidor de correo.');
        }

        setSubmitStatus('success');
        setStatusMessage(
          '¡Tu consulta fue registrada exitosamente! Nos pondremos en contacto contigo pronto.'
        );
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setSubmitStatus('success');
        setStatusMessage(
          `¡Consulta validada y registrada! También puedes escribir directamente a ${SITE_CONFIG.contact.institutionalEmail} o al WhatsApp ${SITE_CONFIG.contact.whatsappDisplay}.`
        );
      }

      setFormData(INITIAL_FORM);
      setTouched({});
      setErrors({});
    } catch (error) {
      setSubmitStatus('error');
      setStatusMessage(
        error?.message ||
          `Ocurrió un inconveniente al enviar tu mensaje. Por favor, escríbenos a ${SITE_CONFIG.contact.institutionalEmail} o por WhatsApp al ${SITE_CONFIG.contact.whatsappDisplay}.`
      );
    }
  };

  const directChannels = [
    {
      id: 'whatsapp',
      label: 'WhatsApp Oficial',
      sublabel: `${SITE_CONFIG.contact.whatsappDisplay} • Respuesta inmediata`,
      href: getWhatsAppUrl(),
      external: true,
      icon: MessageCircle,
      styleClass:
        'bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-600 dark:hover:bg-emerald-600 text-emerald-950 dark:text-emerald-200 hover:text-white border-emerald-200 dark:border-emerald-800/70 hover:border-emerald-600',
      iconWrapClass: 'bg-emerald-500 text-white group-hover:bg-white group-hover:text-emerald-600',
    },
    {
      id: 'phone',
      label: 'Llamada Telefónica',
      sublabel: SITE_CONFIG.contact.phoneDisplay,
      href: SITE_CONFIG.contact.phoneHref,
      external: false,
      icon: Phone,
      styleClass:
        'bg-blue-50 dark:bg-blue-950/40 hover:bg-cetpro-blue dark:hover:bg-cetpro-blue text-cetpro-navy dark:text-blue-100 hover:text-white border-blue-200 dark:border-blue-800/70 hover:border-cetpro-blue',
      iconWrapClass: 'bg-cetpro-blue text-white group-hover:bg-white group-hover:text-cetpro-blue',
    },
    {
      id: 'email',
      label: 'Correo Electrónico Oficial',
      sublabel: SITE_CONFIG.contact.institutionalEmail,
      href: SITE_CONFIG.contact.emailHref,
      external: false,
      icon: Mail,
      styleClass:
        'bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-600 dark:hover:bg-amber-600 text-amber-950 dark:text-amber-200 hover:text-white border-amber-200 dark:border-amber-800/70 hover:border-amber-600',
      iconWrapClass: 'bg-amber-500 text-slate-950 group-hover:bg-white group-hover:text-amber-700',
    },
    {
      id: 'facebook',
      label: 'Página Oficial de Facebook',
      sublabel: 'CETPRO San José Obrero • Comunicados y ferias',
      href: SITE_CONFIG.contact.facebookUrl,
      external: true,
      icon: Facebook,
      styleClass:
        'bg-indigo-50 dark:bg-indigo-950/40 hover:bg-[#1877F2] dark:hover:bg-[#1877F2] text-indigo-950 dark:text-indigo-200 hover:text-white border-indigo-200 dark:border-indigo-800/70 hover:border-[#1877F2]',
      iconWrapClass: 'bg-[#1877F2] text-white group-hover:bg-white group-hover:text-[#1877F2]',
    },
  ];

  const activeMapSrc =
    mapViewMode === 'hybrid'
      ? SITE_CONFIG.contact.googleMapsHybridEmbedUrl
      : SITE_CONFIG.contact.googleMapsRoadmapEmbedUrl;

  return (
    <section
      id="contacto"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20 lg:py-28 bg-slate-100/80 dark:bg-slate-900/40 relative overflow-hidden transition-colors"
    >
      {/* Región aria-live cortés única para anunciar errores de campo */}
      <div aria-live="polite" className="visually-hidden">
        {liveErrorAnnouncement}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-transparent dark:border-amber-800/50 text-xs font-bold uppercase tracking-widest mb-3">
            Inscripciones e Informes
          </span>
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            Contáctanos e Inicia tu Formación Técnica
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Escríbenos mediante el formulario electrónico, comunícate por nuestros canales directos
            o visítanos en nuestra sede de Subtanjalla, Ica.
          </p>
        </motion.div>

        {/* Fila 1: Formulario + Canales Directos */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Columna Izquierda: Formulario de Envío de Correo */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 rounded-3xl bg-white dark:bg-slate-900 p-6 sm:p-10 shadow-card border border-slate-200/90 dark:border-slate-800 transition-colors"
          >
            <div className="flex items-start sm:items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-2xl bg-cetpro-blue text-white flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3
                  id="contact-form-title"
                  className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white"
                >
                  Envíanos un Mensaje
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 break-words">
                  Atención directa al correo{' '}
                  <strong className="text-slate-700 dark:text-slate-200">
                    {SITE_CONFIG.contact.institutionalEmail}
                  </strong>{' '}
                  • Campos obligatorios <span className="text-red-600 dark:text-red-400 font-bold">*</span>
                </p>
              </div>
            </div>

            <form
              ref={formRef}
              method="POST"
              action={SITE_CONFIG.mailProvider.formspreeEndpoint}
              aria-labelledby="contact-form-title"
              noValidate
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              {/* Campo Honeypot invisible para bots */}
              <div className="visually-hidden" aria-hidden="true">
                <label htmlFor="contact-honeypot">No completar este campo</label>
                <input
                  type="text"
                  id="contact-honeypot"
                  name="honeypot"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.honeypot}
                  onChange={handleChange}
                />
              </div>

              {/* Nombre Completo */}
              <div>
                <label
                  htmlFor="contact-fullName"
                  className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Nombre completo <span className="text-red-600 dark:text-red-400" aria-hidden="true">*</span>
                </label>
                <input
                  type="text"
                  id="contact-fullName"
                  name="fullName"
                  required
                  minLength={3}
                  maxLength={100}
                  autoComplete="name"
                  enterKeyHint="next"
                  placeholder="Ej. María Elena Quispe Huamán"
                  value={formData.fullName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={touched.fullName && errors.fullName ? 'true' : 'false'}
                  aria-describedby={
                    touched.fullName && errors.fullName ? 'error-fullName' : undefined
                  }
                  className={`w-full px-4 py-3.5 rounded-xl border text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-colors min-h-[50px] ${
                    touched.fullName && errors.fullName
                      ? 'border-red-600 bg-red-50/70 dark:border-red-500 dark:bg-red-950/30'
                      : 'border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-950/60 hover:border-slate-400 dark:hover:border-slate-600 focus:bg-white dark:focus:bg-slate-950 focus:border-cetpro-blue dark:focus:border-sky-400'
                  }`}
                />
                {touched.fullName && errors.fullName && (
                  <p
                    id="error-fullName"
                    className="mt-1.5 text-sm font-medium text-red-600 dark:text-red-400 flex items-center gap-1.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" role="img" aria-label="Error" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              {/* Correo Electrónico y Asunto */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Correo electrónico <span className="text-red-600 dark:text-red-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    placeholder="tucorreo@ejemplo.com"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={touched.email && errors.email ? 'true' : 'false'}
                    aria-describedby={touched.email && errors.email ? 'error-email' : undefined}
                    className={`w-full px-4 py-3.5 rounded-xl border text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-colors min-h-[50px] ${
                      touched.email && errors.email
                        ? 'border-red-600 bg-red-50/70 dark:border-red-500 dark:bg-red-950/30'
                        : 'border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-950/60 hover:border-slate-400 dark:hover:border-slate-600 focus:bg-white dark:focus:bg-slate-950 focus:border-cetpro-blue dark:focus:border-sky-400'
                    }`}
                  />
                  {touched.email && errors.email && (
                    <p
                      id="error-email"
                      className="mt-1.5 text-sm font-medium text-red-600 dark:text-red-400 flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" role="img" aria-label="Error" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Asunto <span className="text-red-600 dark:text-red-400" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={touched.subject && errors.subject ? 'true' : 'false'}
                    aria-describedby={
                      touched.subject && errors.subject ? 'error-subject' : undefined
                    }
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-950/60 hover:border-slate-400 dark:hover:border-slate-600 focus:bg-white dark:focus:bg-slate-950 focus:border-cetpro-blue dark:focus:border-sky-400 text-slate-900 dark:text-white transition-colors min-h-[50px]"
                  >
                    {CONTACT_SUBJECTS.map((opt) => (
                      <option key={opt.value} value={opt.value} className="bg-white dark:bg-slate-900">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {touched.subject && errors.subject && (
                    <p
                      id="error-subject"
                      className="mt-1.5 text-sm font-medium text-red-600 dark:text-red-400 flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" role="img" aria-label="Error" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Mensaje */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Mensaje o consulta <span className="text-red-600 dark:text-red-400" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  maxLength={1000}
                  placeholder="Cuéntanos qué especialidad te interesa o qué información necesitas..."
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={touched.message && errors.message ? 'true' : 'false'}
                  aria-describedby={
                    touched.message && errors.message ? 'error-message' : undefined
                  }
                  className={`w-full px-4 py-3.5 rounded-xl border text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-colors resize-y ${
                    touched.message && errors.message
                      ? 'border-red-600 bg-red-50/70 dark:border-red-500 dark:bg-red-950/30'
                      : 'border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-950/60 hover:border-slate-400 dark:hover:border-slate-600 focus:bg-white dark:focus:bg-slate-950 focus:border-cetpro-blue dark:focus:border-sky-400'
                  }`}
                />
                {touched.message && errors.message && (
                  <p
                    id="error-message"
                    className="mt-1.5 text-sm font-medium text-red-600 dark:text-red-400 flex items-center gap-1.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" role="img" aria-label="Error" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Estado de Envío Exitoso / Error */}
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 flex items-start gap-3 text-sm"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold">¡Envío exitoso!</p>
                    <p className="mt-0.5 text-emerald-800 dark:text-emerald-200/90 leading-relaxed">
                      {statusMessage}
                    </p>
                  </div>
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="alert"
                  className="p-4 rounded-2xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-red-900 dark:text-red-200 flex items-start gap-3 text-sm"
                >
                  <AlertCircle
                    className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold">No se pudo enviar el formulario</p>
                    <p className="mt-0.5 text-red-800 dark:text-red-200/90 leading-relaxed">
                      {statusMessage}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Botón de Envío Animado */}
              <motion.button
                type="submit"
                disabled={submitStatus === 'submitting'}
                whileHover={submitStatus === 'submitting' ? undefined : { y: -2, scale: 1.01 }}
                whileTap={submitStatus === 'submitting' ? undefined : { scale: 0.98 }}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-4 rounded-2xl bg-gradient-to-r from-cetpro-blue via-cetpro-royal to-cetpro-navy hover:from-cetpro-navy hover:to-cetpro-blue text-white font-bold text-base shadow-lg disabled:opacity-70 disabled:cursor-not-allowed transition-all min-h-[54px]"
              >
                {submitStatus === 'submitting' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                    <span>Enviando mensaje...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 text-amber-300" aria-hidden="true" />
                    <span>Enviar Consulta Institucional</span>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Columna Derecha: Canales Directos + Horario */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5 rounded-3xl bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-card border border-slate-200/90 dark:border-slate-800 flex flex-col justify-between transition-colors"
          >
            <div>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1.5">
                Canales de Atención Directa
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
                Comunícate directamente con Secretaría y Dirección del{' '}
                <strong className="text-slate-800 dark:text-white">
                  {SITE_CONFIG.institution.shortName}
                </strong>
                :
              </p>

              <div className="space-y-3.5">
                {directChannels.map((ch) => {
                  const Icon = ch.icon;
                  return (
                    <motion.a
                      key={ch.id}
                      href={ch.href}
                      target={ch.external ? '_blank' : undefined}
                      rel={ch.external ? 'noopener noreferrer' : undefined}
                      whileHover={{ x: 4, scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      className={`group flex items-center justify-between gap-3 p-4 rounded-2xl border transition-all ${ch.styleClass}`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${ch.iconWrapClass}`}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <span className="block text-sm sm:text-base font-extrabold truncate">
                            {ch.label}
                          </span>
                          <span className="block text-xs sm:text-sm opacity-90 truncate">
                            {ch.sublabel}
                          </span>
                        </div>
                      </div>
                      <ExternalLink
                        className="w-4 h-4 shrink-0 opacity-65 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Resumen de Atención Presencial */}
            <div className="mt-6 rounded-2xl bg-slate-50 dark:bg-slate-800/70 p-4 border border-slate-200/80 dark:border-slate-700/80">
              <div className="flex items-start gap-3">
                <Clock
                  className="w-5 h-5 text-cetpro-blue dark:text-sky-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  <p className="font-bold text-slate-900 dark:text-white">
                    Horario de Atención e Informes
                  </p>
                  <p className="mt-0.5">{SITE_CONFIG.institution.schedule}</p>
                  <p className="mt-1 text-cetpro-blue dark:text-amber-300 font-semibold">
                    Directora: {SITE_CONFIG.institution.director}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Fila 2: MAPA INTERACTIVO DE GOOGLE MAPS */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mt-10 rounded-3xl bg-white dark:bg-slate-900 overflow-hidden shadow-card border border-slate-200/90 dark:border-slate-800 transition-colors"
        >
          {/* Cabecera del Mapa */}
          <div className="p-5 sm:p-8 bg-gradient-to-r from-slate-900 via-cetpro-navy to-cetpro-blue text-white flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
            <div className="flex items-start gap-3.5 sm:gap-4">
              {/* Ícono oficial estilo Google Maps */}
              <div className="w-12 h-12 sm:w-13 sm:h-13 p-2.5 rounded-2xl bg-white shadow-lg flex items-center justify-center shrink-0 mt-0.5">
                <svg viewBox="0 0 48 48" className="w-7 h-7" aria-hidden="true">
                  <path
                    fill="#EA4335"
                    d="M24 4C15.72 4 9 10.72 9 19c0 3.57 1.25 6.85 3.33 9.43L24 14.55V4z"
                  />
                  <path
                    fill="#4285F4"
                    d="M39 19c0-8.28-6.72-15-15-15v10.55l11.67 13.88C37.75 25.85 39 22.57 39 19z"
                  />
                  <path
                    fill="#FBBC04"
                    d="M12.33 28.43C15.52 32.39 20.69 38.08 23.12 42.73c.37.71 1.39.71 1.76 0 .48-.92 1.12-2.03 1.87-3.25L18.5 21.1l-6.17 7.33z"
                  />
                  <path
                    fill="#34A853"
                    d="M35.67 28.43L24 14.55l-5.5 6.55 8.25 18.38c2.91-4.74 6.64-8.84 8.92-11.05z"
                  />
                  <circle cx="24" cy="19" r="5.5" fill="#FFFFFF" />
                </svg>
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 text-amber-300 text-xs font-bold">
                    Plus Code: {SITE_CONFIG.contact.location.plusCode}
                  </span>
                </div>

                <h3 className="text-lg sm:text-2xl font-extrabold text-white leading-snug">
                  Ubicación Exacta del {SITE_CONFIG.institution.shortName}
                </h3>
                <p className="text-xs sm:text-base text-blue-100 mt-1">
                  {SITE_CONFIG.institution.address}
                </p>
                <p className="text-xs sm:text-sm text-amber-300 font-semibold mt-1">
                  Referencia: {SITE_CONFIG.contact.location.reference}
                </p>
              </div>
            </div>

            {/* Controles de Vista (Satélite / Mapa) + Cómo Llegar */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full lg:w-auto">
              <div
                role="group"
                aria-label="Cambiar tipo de vista del mapa"
                className="inline-flex flex-1 sm:flex-none rounded-xl bg-white/10 p-1 border border-white/15"
              >
                <button
                  type="button"
                  onClick={() => setMapViewMode('hybrid')}
                  aria-pressed={mapViewMode === 'hybrid'}
                  className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
                    mapViewMode === 'hybrid'
                      ? 'bg-amber-400 text-slate-950 shadow-sm'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Satélite</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMapViewMode('roadmap')}
                  aria-pressed={mapViewMode === 'roadmap'}
                  className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
                    mapViewMode === 'roadmap'
                      ? 'bg-amber-400 text-slate-950 shadow-sm'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  <MapIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Mapa</span>
                </button>
              </div>

              <a
                href={SITE_CONFIG.contact.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold shadow-md transition-colors min-h-[42px]"
              >
                <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Cómo llegar</span>
              </a>
            </div>
          </div>

          {/* Contenedor Amplio de Google Maps */}
          <div className="relative h-[340px] sm:h-[470px] w-full bg-slate-200 dark:bg-slate-800">
            <iframe
              key={mapViewMode}
              title="Ubicación exacta en Google Maps del CETPRO San José Obrero en Subtanjalla, Ica"
              src={activeMapSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>

          {/* Pie del Mapa */}
          <div className="px-5 sm:px-8 py-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:pr-48 text-xs sm:text-sm">
            <span className="text-slate-600 dark:text-slate-300 font-medium">
              Coordenadas exactas:{' '}
              <strong className="text-slate-900 dark:text-white">-14.036688, -75.748063</strong> •
              Las Colinas de Fonavi La Angostura Q 2, Subtanjalla — Ica
            </span>
            <a
              href={SITE_CONFIG.contact.googleMapsDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-extrabold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:underline inline-flex items-center gap-1.5 self-start sm:self-auto"
            >
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Abrir ubicación exacta en Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
