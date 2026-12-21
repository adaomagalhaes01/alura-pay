import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CalendarCheck, Minus, Plus, QrCode, Ticket, Wallet, Wifi } from 'lucide-react';
import Button from '../components/landing/Button';
import SectionTitle from '../components/landing/SectionTitle';

const ACCORDION_ITEMS = [
  {
    num: '01',
    title: 'Carteira Digital',
    desc: 'Consulta o saldo e acompanha todos os teus movimentos.',
    icon: Wallet,
  },
  {
    num: '02',
    title: 'Bilhetes Universitários',
    desc: 'Compra bilhetes de forma rápida e digital.',
    icon: Ticket,
  },
  {
    num: '03',
    title: 'Reservas de Viagem',
    desc: 'Escolhe a tua rota e reserva o teu lugar.',
    icon: CalendarCheck,
  },
  {
    num: '04',
    title: 'QR Code',
    desc: 'Apresenta o teu código digital para validação da viagem.',
    icon: QrCode,
  },
];

export default function Benefits() {
  const [openIndex, setOpenIndex] = useState(0);

  const scrollToFeatures = () => {
    const el = document.querySelector('#demo');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="beneficios"
      className="py-20 sm:py-28 bg-gradient-to-br from-[#1F1836] via-[#252238] to-[#2B1B4D] text-white relative overflow-hidden"
    >
      {/* Subtle brand glow */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FF2A85]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#7656D6]/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Lado esquerdo: Título + Cartões digitais sobrepostos */}
          <div className="lg:col-span-6">
            <SectionTitle
              align="left"
              dark
              eyebrow="Experiência Alura Pay"
              title="Simplifica as tuas viagens. Ganha mais tempo para o que importa."
              description="Da compra do bilhete à validação da viagem, a Alura Pay transforma a tua experiência de mobilidade universitária."
            />

            {/* Composição visual com cartões digitais sobrepostos */}
            <div className="mt-10 relative h-56 sm:h-72 max-w-md mx-auto lg:mx-0">
              {/* Cartão traseiro */}
              <motion.div
                initial={{ opacity: 0, y: 24, rotate: -8 }}
                whileInView={{ opacity: 1, y: 0, rotate: -6 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="absolute top-2 left-1 sm:left-2 w-[82%] max-w-[300px] sm:w-80 h-40 sm:h-44 rounded-2xl bg-gradient-to-br from-[#5B9BEE] to-[#7656D6] p-4 sm:p-5 shadow-2xl border border-white/20"
              >
                <div className="flex justify-between items-center text-xs text-white/80">
                  <span>Cartão Universitário</span>
                  <Wifi className="w-4 h-4 rotate-90" />
                </div>
                <p className="mt-5 sm:mt-6 font-display text-xl sm:text-2xl font-extrabold">12.000 Kz</p>
                <p className="mt-4 sm:mt-6 text-xs text-white/75 tracking-widest font-mono">•••• 3190</p>
              </motion.div>

              {/* Cartão frontal */}
              <motion.div
                initial={{ opacity: 0, y: 30, rotate: 4 }}
                whileInView={{ opacity: 1, y: 0, rotate: 2 }}
                whileHover={{ y: -6, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="absolute top-12 sm:top-14 left-8 sm:left-16 w-[82%] max-w-[300px] sm:w-80 h-40 sm:h-44 rounded-2xl bg-gradient-to-br from-[#7656D6] via-[#6040BD] to-[#FF2A85] p-4 sm:p-5 shadow-[0_24px_50px_rgba(0,0,0,0.45)] border border-white/25"
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold tracking-wider uppercase text-white/85">
                    ALURA Pay
                  </span>
                  <Wifi className="w-4 h-4 rotate-90 text-white/90" />
                </div>
                <p className="mt-4 sm:mt-5 text-[11px] text-white/75">Saldo principal</p>
                <p className="font-display text-xl sm:text-2xl font-extrabold">24.500 Kz</p>
                <div className="mt-3 sm:mt-4 flex justify-between items-center text-xs text-white/85">
                  <span>Estudante Verificado</span>
                  <span className="font-mono tracking-widest">•••• 4829</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Lado direito: Accordion interactivo */}
          <div className="lg:col-span-6 space-y-3.5">
            {ACCORDION_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? 'bg-white/10 border-[#FF2A85]/50 shadow-lg'
                      : 'bg-white/[0.04] border-white/10 hover:bg-white/[0.07]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-4 sm:px-5 py-4 flex items-center justify-between gap-3 sm:gap-4 text-left"
                  >
                    <div className="flex items-center gap-3 sm:gap-3.5">
                      <motion.div
                        animate={{ scale: isOpen ? 1.08 : 1 }}
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          isOpen
                            ? 'bg-gradient-to-br from-[#FF2A85] to-[#7656D6] text-white'
                            : 'bg-white/10 text-[#A58BEF]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </motion.div>
                      <span className="font-display font-bold text-base sm:text-xl">
                        <span className="text-[#FF7AB4] mr-2">{item.num}.</span>
                        {item.title}
                      </span>
                    </div>
                    <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 sm:px-5 pb-5 sm:pl-[74px] text-[15.5px] text-white/80 leading-relaxed">
                          {item.desc}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            <div className="pt-4">
              <Button variant="pink" size="lg" onClick={scrollToFeatures}>
                Explorar funcionalidades
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
