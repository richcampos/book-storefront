import React from 'react';
import { Presentation, BriefcaseBusiness, Flag, Download, Trophy, ArrowRight } from 'lucide-react';

export const CorePillars: React.FC = () => {
  const services = [
    {
      icon: Presentation,
      format: '60–90 min',
      title: 'Conferencia Magistral',
      subtitle: 'La Estrategia del Bogey Inteligente en los Negocios',
      audience:
        'Para convenciones anuales, comités directivos y foros de liderazgo. Cómo la Segunda Derivada, el Autogobierno y la Regla 7 de 10 evitan hoyos explosivos bajo incertidumbre.',
      number: '01',
    },
    {
      icon: BriefcaseBusiness,
      format: '4 u 8 h · Presencial',
      title: 'Taller Ejecutivo',
      subtitle: 'El Método M.E.T.A. aplicado a la Ejecución Directiva',
      audience:
        'Para equipos gerenciales y líderes de proyecto. Diagnóstico en vivo de cuellos de botella, estrategias de Lay-up y protocolos de Recovery. Incluye ejemplar de 5 Reglas de Oro de Campos y guía táctica para cada participante.',
      number: '02',
    },
    {
      icon: Flag,
      format: 'Jornada completa',
      title: 'Experiencia en Campo',
      subtitle: 'Liderazgo y Gestión de Riesgos en el Green',
      audience:
        'Clínica y torneo corporativo en formato foursomes (A Go-Go) para consejos, comités directivos y clientes VIP. Incluye sesión de cierre en el Hoyo 19, libro dedicado y Tarjeta Scoring M.E.T.A.',
      number: '03',
    },
    {
      icon: Trophy,
      format: '45–60 min',
      title: 'Charla y Clínica para Clubes y Torneos',
      subtitle: 'Cómo romper la barrera de los 90 golpes sin cambiar tu swing',
      audience:
        'Ideal para comidas de premiación, inauguraciones de torneo o clínicas de socios, con opción de paquete de ejemplares firmados para el kit de bienvenida.',
      number: '04',
    },
  ];

  return (
    <section id="services" className="py-20 sm:py-24 bg-alabaster border-b border-obsidian/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="inline-block text-xs font-extrabold uppercase tracking-[0.2em] text-vermilion bg-vermilion-light px-3 py-1 rounded-full">
            Conferencias, Talleres y Consultoría CaRIsma
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-obsidian tracking-tight">
            Del Green a la Alta Dirección: Ejecución, Riesgo y Resiliencia
          </h2>
          <p className="text-base sm:text-lg text-obsidian/70 leading-relaxed">
            Traducimos las leyes inquebrantables de la prevención de riesgos industriales y el golf estratégico
            en herramientas directivas de alto impacto para tu organización o club.
          </p>
          <a
            href="./brochure-conferencias-talleres.pdf"
            download
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-vermilion text-white text-sm sm:text-base font-bold hover:bg-vermilion-hover transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" />
            Descargar Brochure de Conferencias y Talleres (PDF)
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
            <div
              key={service.number}
              className="relative bg-white rounded-2xl p-7 border border-obsidian/10 hover:border-vermilion/50 transition-all shadow-card flex flex-col group"
            >
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-xl bg-vermilion-light flex items-center justify-center">
                  <Icon className="w-6 h-6 text-vermilion" />
                </div>
                <span className="text-xs font-mono font-bold text-obsidian/35">
                  {service.number}
                </span>
              </div>
              <span className="mt-6 text-xs font-mono font-bold uppercase tracking-wider text-vermilion">
                {service.format}
              </span>
              <h3 className="mt-2 font-display font-extrabold text-2xl text-obsidian">
                {service.title}
              </h3>
              <p className="mt-3 font-display font-bold text-lg leading-snug text-obsidian">
                {service.subtitle}
              </p>
              <p className="mt-4 text-sm text-obsidian/70 leading-relaxed">
                {service.audience}
              </p>
              <div className="mt-6 pt-5 border-t border-obsidian/10 flex items-center justify-between text-xs font-bold text-obsidian/60 group-hover:text-vermilion transition-colors">
                <span>Solicitar propuesta</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
