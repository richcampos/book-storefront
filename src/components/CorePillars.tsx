import React from 'react';
import { Presentation, BriefcaseBusiness, Flag, Download, ArrowRight, LucideIcon } from 'lucide-react';
import type { ContactInterest } from './Footer';

interface CorePillarsProps {
  onSelectContactInterest: (interest: ContactInterest) => void;
}

interface ServiceProgram {
  icon: LucideIcon;
  format: string;
  title: string;
  subtitle: string;
  audience: string;
  number: string;
  contactInterest: ContactInterest;
}

export const CorePillars: React.FC<CorePillarsProps> = ({ onSelectContactInterest }) => {
  const services: ServiceProgram[] = [
    {
      icon: Presentation,
      format: '60 a 90 min',
      title: 'Conferencia Magistral',
      subtitle: 'La Estrategia del Bogey Inteligente en los Negocios',
      contactInterest: 'Conferencia Magistral',
      audience:
        'Dirigida a convenciones anuales, consejos de administración, comités directivos, foros empresariales y encuentros del sector asegurador y de industrias de alta exigencia operativa.',
      number: '01',
    },
    {
      icon: BriefcaseBusiness,
      format: '4 u 8 horas',
      title: 'Taller Ejecutivo',
      subtitle: 'El Método M.E.T.A. aplicado a la Ejecución Directiva',
      contactInterest: 'Taller Ejecutivo',
      audience:
        'Dirigido a equipos gerenciales, mandos medios y líderes de proyecto. Protocolos de Lay-up, Recovery y Física de la Humildad. Incluye ejemplar de bolsillo y guía táctica.',
      number: '02',
    },
    {
      icon: Flag,
      format: 'Jornada completa',
      title: 'Experiencia en Campo',
      subtitle: 'Liderazgo y Gestión de Riesgos en el Green',
      contactInterest: 'Experiencia en Campo',
      audience:
        'Clínica vivencial y recorrido guiado en foursomes para consejos, clientes VIP y directivos (golfistas y no golfistas), con sesión de cierre y reflexión en el Hoyo 19 y kit de campo.',
      number: '03',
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
            en herramientas directivas de alto impacto para tu organización.
          </p>
          <p className="inline-block rounded-xl border border-vermilion/20 bg-white px-5 py-3 text-sm sm:text-base font-semibold text-obsidian shadow-sm">
            Todos nuestros programas están diseñados tanto para golfistas como para público no golfista, sin requerir experiencia previa ni equipo propio.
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

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
            <a
              key={service.number}
              href="#contacto"
              onClick={() => onSelectContactInterest(service.contactInterest)}
              className="relative bg-white rounded-2xl p-7 border border-obsidian/10 hover:border-vermilion/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vermilion transition-all shadow-card flex flex-col group"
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
            </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
