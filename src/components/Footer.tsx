import React, { useState } from 'react';
import { Mail, MessageCircle, Send } from 'lucide-react';

export const CONTACT_INTERESTS = [
  'Compra de libros por volumen',
  'Conferencia Magistral',
  'Taller Ejecutivo',
  'Experiencia en Campo',
  'Consultoría CaRIsma',
] as const;

export type ContactInterest = (typeof CONTACT_INTERESTS)[number];

const isValidEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

interface FooterProps {
  interest: ContactInterest;
  onInterestChange: (interest: ContactInterest) => void;
}

export const Footer: React.FC<FooterProps> = ({ interest, onInterestChange }) => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setEmailError('Ingresa un correo válido, por ejemplo nombre@dominio.com.');
      return;
    }

    setSubmissionStatus('sending');

    try {
      const response = await fetch('https://formspree.io/f/xwlblwzk', {
        method: 'POST',
        body: new FormData(event.currentTarget),
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        console.error(`Formspree submission failed with status ${response.status}`);
        setSubmissionStatus('error');
        return;
      }

      setSubmissionStatus('success');
      setEmail('');
    } catch (error) {
      console.error('Unable to submit the contact form to Formspree', error);
      setSubmissionStatus('error');
    }
  };

  return (
    <footer id="contacto" className="bg-obsidian text-alabaster">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block text-xs font-mono font-bold uppercase tracking-[0.18em] text-amber-gold">
              Contacto directo
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white leading-tight">
              Hablemos de estrategias que generen resultados
            </h2>
            <p className="text-base text-white/65 leading-relaxed">
              Compras de libros, conferencias y programas ejecutivos.
            </p>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 text-sm">
              <a
                href="mailto:contacto@carisma.com.mx"
                className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-vermilion" />
                contacto@carisma.com.mx
              </a>
              <a
                href="https://wa.me/525647718542"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-vermilion" />
                +52 56 4771 8542
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-7 space-y-4"
          >
            <label htmlFor="contact-interest" className="block">
              <span className="block text-sm font-bold text-white mb-2">
                Motivo de contacto
              </span>
              <select
                id="contact-interest"
                name="interest"
                value={interest}
                onChange={(event) => {
                  const selectedInterest = CONTACT_INTERESTS.find(
                    (option) => option === event.currentTarget.value
                  );
                  if (selectedInterest) onInterestChange(selectedInterest);
                }}
                className="w-full px-4 py-3.5 rounded-xl bg-white text-obsidian text-sm border border-white/20 focus:outline-none focus:ring-2 focus:ring-vermilion"
              >
                {CONTACT_INTERESTS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label htmlFor="contact-email" className="block">
              <span className="block text-sm font-bold text-white mb-2">
                Correo electrónico
              </span>
              <input
                id="contact-email"
                type="email"
                name="email"
                required
                value={email}
                onChange={(event) => {
                  const value = event.target.value;
                  setEmail(value);
                  setSubmissionStatus('idle');
                  if (emailError) {
                    setEmailError(
                      isValidEmail(value)
                        ? ''
                        : 'Ingresa un correo válido, por ejemplo nombre@dominio.com.'
                    );
                  }
                }}
                onBlur={() => {
                  setEmailError(
                    isValidEmail(email)
                      ? ''
                      : 'Ingresa un correo válido, por ejemplo nombre@dominio.com.'
                  );
                }}
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? 'contact-email-error' : undefined}
                placeholder="nombre@empresa.com"
                className="w-full px-4 py-3.5 rounded-xl bg-white text-obsidian text-sm border border-white/20 placeholder:text-obsidian/45 focus:outline-none focus:ring-2 focus:ring-vermilion"
              />
              {emailError && (
                <span id="contact-email-error" className="mt-1 block text-sm text-rose-300">
                  {emailError}
                </span>
              )}
            </label>

            <button
              type="submit"
              disabled={submissionStatus === 'sending'}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-vermilion text-white text-sm font-bold hover:bg-vermilion-hover disabled:opacity-60 disabled:cursor-wait transition-colors"
            >
              <Send className="w-4 h-4" />
              {submissionStatus === 'sending' ? 'Enviando...' : 'Enviar consulta'}
            </button>
            {submissionStatus === 'success' && (
              <p role="status" className="text-sm text-emerald-300">
                Tu consulta fue enviada. Te responderemos pronto.
              </p>
            )}
            {submissionStatus === 'error' && (
              <p role="alert" className="text-sm text-rose-300">
                No se pudo enviar tu consulta. Inténtalo de nuevo o escríbenos a contacto@carisma.com.mx.
              </p>
            )}
          </form>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <img
            src="./logo-carisma-r-07.png"
            alt="CaRIsma"
            className="h-10 w-auto max-w-[170px] object-contain"
          />
          <div className="text-center sm:text-right space-y-1">
            <p>Obra literaria con Derechos de Autor en trámite ante INDAUTOR (folio 03-2026-112312253200-01). <br /> Marca MÉTODO M.E.T.A. en trámite ante el IMPI en Clase 41 (Exp. 3750512).</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
