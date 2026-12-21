import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Funcionalidades', href: '#funcionalidades' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Benefícios', href: '#beneficios' },
  { label: 'Perguntas frequentes', href: '#faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAnchor = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgba(37,34,56,0.06)] border-b border-[#EAE7F1]/80 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleAnchor('#inicio');
          }}
          className="flex items-center gap-2.5 group focus:outline-none shrink-0"
          aria-label="Alura Pay — Início"
        >
          <img
            src="/logo-alura-icon.png"
            alt="Alura Pay"
            className="w-9 h-9 object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-display font-extrabold text-xl tracking-[-0.03em] text-[#252238]">
            ALURA <span className="text-[#FF2A85]">Pay</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Navegação principal">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleAnchor(item.href);
              }}
              className="relative text-[15.5px] font-medium text-[#4B475C] hover:text-[#7656D6] transition-colors py-1 group"
            >
              {item.label}
              <span className="absolute left-0 -bottom-0.5 w-0 h-[2px] rounded-full bg-gradient-to-r from-[#7656D6] to-[#FF2A85] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
            Entrar
          </Button>
          <Button variant="primary" size="sm" onClick={() => handleAnchor('#demo')}>
            Começar agora
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden w-10 h-10 rounded-xl bg-white/90 border border-[#EAE7F1] flex items-center justify-center text-[#252238] shadow-sm"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-b border-[#EAE7F1] shadow-lg"
          >
            <div className="px-5 py-5 flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchor(item.href);
                  }}
                  className="px-3 py-2.5 rounded-xl text-[15px] font-medium text-[#252238] hover:bg-[#F0ECFC] hover:text-[#7656D6] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-[#EAE7F1] flex flex-col gap-2.5">
                <Button variant="outline" size="md" className="w-full" onClick={() => navigate('/login')}>
                  Entrar
                </Button>
                <Button variant="primary" size="md" className="w-full" onClick={() => handleAnchor('#demo')}>
                  Começar agora
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
