import React from 'react';
import { Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#1F1836] text-white pt-16 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Coluna 1: Alura Pay */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo-alura-icon.png"
                alt="Alura Pay"
                className="w-9 h-9 object-contain"
              />
              <span className="font-display font-extrabold text-xl tracking-tight">
                ALURA <span className="text-[#FF2A85]">Pay</span>
              </span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed max-w-xs">
              A carteira digital pensada para transformar a mobilidade universitária em Angola com
              pagamentos rápidos, bilhetes digitais e validação por QR Code.
            </p>
            <div className="flex items-center gap-2 text-xs text-white/60">
              <MapPin className="w-4 h-4 text-[#FF2A85]" />
              <span>Luanda, Angola</span>
            </div>
          </div>

          {/* Coluna 2: Plataforma */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white/90 mb-4">
              Plataforma
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#funcionalidades')}
                  className="hover:text-white transition-colors"
                >
                  Funcionalidades
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#visao-geral')}
                  className="hover:text-white transition-colors"
                >
                  Carteira digital
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#demo')}
                  className="hover:text-white transition-colors"
                >
                  Bilhetes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#beneficios')}
                  className="hover:text-white transition-colors"
                >
                  Reservas
                </button>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Suporte */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white/90 mb-4">
              Suporte
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#como-funciona')}
                  className="hover:text-white transition-colors"
                >
                  Centro de ajuda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#faq')}
                  className="hover:text-white transition-colors"
                >
                  Perguntas frequentes
                </button>
              </li>
              <li>
                <a
                  href="mailto:suporte@alurapay.ao"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#A58BEF]" />
                  suporte@alurapay.ao
                </a>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Aceder ao painel
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 4: Redes sociais */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white/90 mb-4">
              Redes sociais
            </h4>
            <p className="text-sm text-white/70 mb-4">
              Acompanha as novidades da mobilidade universitária.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Alura Pay"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#FF2A85] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Alura Pay"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#7656D6] flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="tel:+244900000000"
                aria-label="Contacto telefónico"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#5B9BEE] flex items-center justify-center transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© 2026 Alura Pay. Todos os direitos reservados.</p>
          <p>Feito para estudantes universitários em Angola.</p>
        </div>
      </div>
    </footer>
  );
}
