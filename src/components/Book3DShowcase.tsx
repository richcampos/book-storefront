import React from 'react';

interface Book3DShowcaseProps {
  onOpenReader: () => void;
}

export const Book3DShowcase: React.FC<Book3DShowcaseProps> = ({ onOpenReader }) => {
  return (
    <div className="relative flex flex-col items-center justify-center py-4 select-none">
      {/* Subtle Ambient Glow */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/20 via-amber-500/15 to-sky-500/15 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Bestseller Pill */}

      {/* 3D Book Container */}
      <div
        onClick={onOpenReader}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onOpenReader()}
        aria-label="Leer el Capítulo 1 de 5 Reglas de Oro de Campos"
        className="perspective-1200 cursor-pointer group relative my-2"
      >
        <div className="relative w-[280px] sm:w-[330px] h-[410px] sm:h-[470px] book-tilt shadow-book rounded-r-xl rounded-l-[4px] bg-[#141619] text-alabaster border border-obsidian/20 flex flex-col justify-between p-6 sm:p-7 overflow-hidden">
          {/* Full-Bleed Uploaded Artwork Background */}
          <img
            src="IMG_0278.jpeg"
            alt="Portada de 5 Reglas de Oro de Campos"
            className="absolute inset-0 w-full h-full object-cover object-center z-0 transition-transform duration-700 group-hover:scale-[1.03]"
          />

          {/* Left Spine Highlight & Crease */}
          <div className="absolute top-0 bottom-0 left-0 w-6 bg-gradient-to-r from-white/25 via-black/45 to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 bottom-0 left-5 w-[1.5px] bg-white/20 z-20 pointer-events-none" />

          {/* Top Title & Editorial Header */}
          {/* Author Footer */}

          {/* Subtle Diagonal Foil Sheen */}
          <div className="absolute -inset-full top-0 block w-1/2 -skew-x-12 bg-gradient-to-r from-transparent to-white/15 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-20 pointer-events-none" />
        </div>

        {/* Right Page Edge Effect */}
        <div className="hidden sm:block absolute top-2 bottom-2 -right-3 w-3.5 book-pages-edge rounded-r-sm shadow-inner pointer-events-none" />
      </div>

      {/* Caption under book */}
      <button
        onClick={onOpenReader}
        className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-obsidian/70 hover:text-vermilion transition-colors group"
      >
        <span className="w-2 h-2 rounded-full bg-vermilion animate-pulse" />
        <span>Haz clic en la portada para leer el Capítulo 1 gratis.</span>
      </button>
      <p className="mt-2 max-w-sm text-center text-xs leading-relaxed text-obsidian/60">
        Disponible a partir del 18 de diciembre de 2026 en Amazon (tapa blanda y Kindle) y desde enero de 2027 en edición física local.
      </p>
    </div>
  );
};
