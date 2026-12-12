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

interface FooterProps {
  interest: ContactInterest;
  onInterestChange: (interest: ContactInterest) => void;
}

export const Footer: React.FC<FooterProps> = ({ interest, onInterestChange }) => {
  const [email, setEmail] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;

    const subject = encodeURIComponent(`Consulta: ${interest}`);
    const body = encodeURIComponent(
      `Motivo de contacto: ${interest}\nCorreo de contacto: ${email}`
    );
    window.location.href = `mailto:contacto@carisma.com.mx?subject=${subject}&body=${body}`;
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
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="nombre@empresa.com"
                className="w-full px-4 py-3.5 rounded-xl bg-white text-obsidian text-sm border border-white/20 placeholder:text-obsidian/45 focus:outline-none focus:ring-2 focus:ring-vermilion"
              />
            </label>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-vermilion text-white text-sm font-bold hover:bg-vermilion-hover transition-colors"
            >
              <Send className="w-4 h-4" />
              Enviar consulta
            </button>
          </form>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <span className="font-display font-extrabold text-white tracking-tight">
            CaRIsma
          </span>
          <div className="text-center sm:text-right space-y-1">
            <p>Obra literaria con Derechos de Autor en trámite ante INDAUTOR (folio 03-2026-112312253200-01). <br /> Marca MÉTODO M.E.T.A. en trámite ante el IMPI en Clase 41 (Exp. 3750512).</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
