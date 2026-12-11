import React from 'react';
import { ArrowUpRight, BookOpen, CalendarDays, Mail, MessageCircle } from 'lucide-react';

interface TableOfContentsProps {
  onOpenReader: () => void;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({ onOpenReader }) => {
  return (
    <section id="inside" className="py-20 sm:py-24 bg-white border-b border-obsidian/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-obsidian tracking-tight">
            Los Libros
          </h2>
          <p className="text-base sm:text-lg text-obsidian/70">
            Dos perspectivas estratégicas, un mismo principio: tomar mejores decisiones bajo presión.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          <article id="las-5-reglas" className="scroll-mt-24 rounded-3xl border-2 border-vermilion/20 bg-alabaster p-6 sm:p-8 lg:p-10 shadow-card">
            <div className="grid lg:grid-cols-[minmax(220px,0.8fr)_2fr] gap-8 lg:gap-10 items-start">
              <div className="mx-auto w-full max-w-[300px] lg:max-w-none">
                <div className="aspect-[2/3] rounded-2xl overflow-hidden bg-obsidian shadow-xl border border-obsidian/10">
                  <img
                    src="./IMG_0278.jpeg"
                    alt="Portada de 5 Reglas de Oro de Campos"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.16em] text-vermilion bg-vermilion-light px-3 py-2 rounded-full">
                    <CalendarDays className="w-4 h-4" />
                    Amazon · 18 de diciembre de 2026
                  </span>
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight text-obsidian">
                    5 Reglas de Oro de Campos
                  </h3>
                  <p className="mt-2 text-lg font-semibold text-obsidian/75">
                    El Método M.E.T.A. para jugar mejor golf y tomar mejores decisiones
                  </p>
                </div>
                <p className="text-sm sm:text-base text-obsidian/75 leading-relaxed">
                  En esta guía práctica de bolsillo (5&quot; × 8&quot;, 91 páginas, diseñada para llevar en la bolsa de golf), aprenderás a aplicar el Ciclo M.E.T.A. (Medir, Elegir, Tirar, Aprender) y las 5 Reglas de Oro (Autogobierno, Recovery, Lay-up, Approach y Putting) para dominar el Bogey Inteligente (+1 por hoyo) y disfrutar cada ronda con serenidad.
                </p>
                <p className="text-sm sm:text-base text-obsidian/75 leading-relaxed">
                  <strong className="text-obsidian">Formato y contenido:</strong> 5&quot; × 8&quot;, 91 páginas, 6 diagramas tácticos, Tabla de Registro de Distancias, Bitácora de Ronda y acceso por Código QR a la Bóveda Digital.
                </p>
                <p className="text-sm sm:text-base font-semibold text-obsidian/75">
                  Edición física local disponible a partir de enero de 2027.
                </p>
                <div className="rounded-2xl bg-white/80 border border-obsidian/10 p-4 sm:p-5">
                  <h4 className="font-display font-bold text-obsidian">Ediciones Amazon desde el 18 de diciembre de 2026:</h4>
                  <ul className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-obsidian/75">
                    <li><strong className="text-obsidian">Tapa blanda (Amazon KDP):</strong> $16.99 USD (~$340 MXN)</li>
                    <li><strong className="text-obsidian">Kindle eBook:</strong> $6.99 USD (~$140 MXN)</li>
                    <li><strong className="text-obsidian">Ejemplar físico directo / firmado:</strong> $350–$390 MXN</li>
                    <li><strong className="text-obsidian">Lotes corporativos (50+ copias) y Pro-Shops:</strong> Precio especial B2B</li>
                  </ul>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://wa.me/525647718542"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-vermilion text-white text-sm font-bold hover:bg-vermilion-hover transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Reservar ejemplar / Pedidos por WhatsApp
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={onOpenReader}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-obsidian/20 bg-white text-sm font-bold text-obsidian hover:border-obsidian/40 transition-colors"
                  >
                    <BookOpen className="w-4 h-4" />
                    Lee el Capítulo 1: La batalla antes del golpe
                  </button>
                </div>
              </div>
            </div>
          </article>

          <article className="rounded-2xl border border-obsidian/10 bg-alabaster text-obsidian p-5 sm:p-7 lg:mx-auto lg:w-4/5">
            <div className="flex flex-col md:flex-row md:items-start gap-5 md:gap-8">
              <div className="shrink-0">
                <span className="inline-flex text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-obsidian/65 bg-white px-3 py-2 rounded-full">
                  Próximamente · 2027
                </span>
              </div>
              <div className="min-w-0 space-y-3">
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">
                  La Segunda Derivada
                </h3>
                <p className="font-semibold text-obsidian/75">
                  Liderazgo, gestión de riesgos y decisiones bajo presión
                </p>
                <p className="text-sm sm:text-base text-obsidian/65 leading-relaxed">
                  Los grandes desastres corporativos rara vez nacen del primer error, sino de la decisión emocional inmediata que se toma para intentar compensarlo. Basado en casi cuarenta años de trayectoria en alta dirección y prevención de riesgos industriales, este libro traduce el principio del Bogey Inteligente y el Método M.E.T.A. a la sala de juntas: cómo evaluar la consecuencia de las consecuencias y blindar los resultados cuando el margen de error es mínimo.
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                  <a
                    href="mailto:contacto@carisma.com.mx?subject=Lista%20de%20espera%20-%20La%20Segunda%20Derivada"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-obsidian/20 bg-white text-obsidian/80 text-sm font-semibold hover:border-obsidian/40 hover:text-obsidian transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Unirme a la lista de espera
                  </a>
                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-obsidian/60 hover:text-obsidian transition-colors"
                  >
                    ¿Quieres llevar esta metodología a tu empresa hoy? Conoce la Conferencia Magistral
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
