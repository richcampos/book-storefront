import React from 'react';

export const LeadMagnetSection: React.FC = () => {
  return (
    <section
      id="recursos"
      className="py-20 sm:py-24 bg-white border-b border-obsidian/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-obsidian text-white p-7 sm:p-10 lg:p-12 shadow-xl overflow-hidden relative">
          <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-vermilion/20 blur-3xl pointer-events-none" />

          <div className="relative max-w-3xl mx-auto text-center space-y-6">
            <span className="inline-block text-xs font-extrabold uppercase tracking-[0.2em] text-amber-gold">
              Recursos gratuitos
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
              Descarga gratuita de la Guía de Bolsillo
            </h2>
            <p className="text-base sm:text-lg text-white/75">
              Las 5 Reglas de Oro del Método M.E.T.A.
            </p>

            <div className="mx-auto max-w-xl">
              <iframe
                title="Formulario de MailerLite"
                src="./mailer-lite-form.html"
                className="w-full border-0"
                style={{ height: '200px' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
