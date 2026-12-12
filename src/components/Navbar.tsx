import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isDarkMode, onToggleDarkMode }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Announcement Bar */}

      {/* Main Navigation */}
      <div className="relative bg-alabaster/90 backdrop-blur-md border-b border-obsidian/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-obsidian text-alabaster flex items-center justify-center font-display font-extrabold text-sm tracking-tighter group-hover:bg-vermilion transition-colors">
              C
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-base tracking-tight leading-none text-obsidian">
                CaRIsma
              </span>
              <span className="hidden sm:inline text-[11px] text-obsidian/60 font-medium tracking-wider uppercase mt-0.5">
                Por Ismael Campos Rodríguez
              </span>
            </div>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-obsidian/75">
            <a href="#inside" className="hover:text-vermilion transition-colors">
              Los Libros
            </a>
            <a href="#services" className="hover:text-vermilion transition-colors">
              Conferencias y Talleres
            </a>
            <a href="#author" className="hover:text-vermilion transition-colors">
              El Autor
            </a>
            <a href="#recursos" className="hover:text-vermilion transition-colors">
              Recursos
            </a>
            <a href="#contacto" className="hover:text-vermilion transition-colors">
              Contacto
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <a
              href="#las-5-reglas"
              className="inline-flex items-center px-2 sm:px-4 py-2 rounded-lg text-[10px] sm:text-sm font-bold text-white bg-vermilion hover:bg-vermilion-hover transition-all shadow-sm"
            >
              Preventa · 18 dic
            </a>

            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={isDarkMode ? 'Activar modo claro' : 'Activar modo oscuro'}
              title={isDarkMode ? 'Activar modo claro' : 'Activar modo oscuro'}
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-obsidian/15 bg-white text-obsidian hover:border-obsidian/40 transition-colors"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-obsidian/15 bg-white text-obsidian hover:border-obsidian/40 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {isMobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Navegación móvil"
            className="md:hidden absolute inset-x-0 top-full border-b border-obsidian/10 bg-alabaster shadow-lg"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col text-sm font-medium text-obsidian/75">
              <a
                href="#inside"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-3 rounded-lg hover:bg-white hover:text-vermilion transition-colors"
              >
                Los Libros
              </a>
              <a
                href="#services"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-3 rounded-lg hover:bg-white hover:text-vermilion transition-colors"
              >
                Conferencias y Talleres
              </a>
              <a
                href="#author"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-3 rounded-lg hover:bg-white hover:text-vermilion transition-colors"
              >
                El Autor
              </a>
              <a
                href="#recursos"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-3 rounded-lg hover:bg-white hover:text-vermilion transition-colors"
              >
                Recursos
              </a>
              <a
                href="#contacto"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-3 rounded-lg hover:bg-white hover:text-vermilion transition-colors"
              >
                Contacto
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
