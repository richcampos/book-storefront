import React from 'react';
import { FormatId, BookFormat } from '../data/bookData';
import { Book3DShowcase } from './Book3DShowcase';

interface HeroSectionProps {
  selectedFormat: FormatId;
  onSelectFormat: (id: FormatId) => void;
  onAddToCart: (format: BookFormat) => void;
  onOpenReader: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenReader,
}) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:py-16 lg:py-20 bg-editorial-grid border-b border-obsidian/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: High-Conversion Copy & Format Picker */}
          <div className="lg:col-span-7 space-y-6">
            {/* Social Proof Rating Pill */}

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[54px] text-obsidian tracking-tight leading-[1.06]">
                Estrategia bajo presión: Del campo de golf a la alta dirección.
              </h1>
              <p className="text-base sm:text-lg text-obsidian/75 leading-relaxed max-w-2xl">
                Liderazgo, resiliencia y toma de decisiones cuando el margen de
                error es mínimo. Descubre el Método M.E.T.A. aplicado a la alta
                gerencia y al golf estratégico.
              </p>
              <p className="text-sm sm:text-base font-semibold text-obsidian bg-white border-l-4 border-vermilion rounded-r-lg px-4 py-3 shadow-sm">
                Disponible el 18 de diciembre de 2026 en Amazon (Kindle y Tapa
                blanda) y desde enero de 2027 en edición física local
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="#las-5-reglas"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-sm sm:text-base font-bold text-white bg-vermilion hover:bg-vermilion-hover transition-colors shadow-sm"
              >
                Conocer 5 Reglas de Oro
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-sm sm:text-base font-bold text-obsidian bg-white border border-obsidian/20 hover:border-obsidian/40 transition-colors shadow-sm"
              >
                Servicios y Clínicas
              </a>
            </div>

            {/* Trust Micro-bar */}
          </div>

          {/* Right Column: Interactive 3D Book Cover Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <Book3DShowcase onOpenReader={onOpenReader} />
          </div>
        </div>
      </div>
    </section>
  );
};
