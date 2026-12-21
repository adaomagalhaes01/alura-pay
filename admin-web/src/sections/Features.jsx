import React from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, CheckCircle2, CreditCard, MapPin, Ticket, Wallet } from 'lucide-react';
import SectionTitle from '../components/landing/SectionTitle';
import { cardReveal, staggerContainer } from '../hooks/useScrollAnimation';

const CHART_BARS = [42, 65, 52, 84, 70, 95, 78];

export default function Features() {
  return (
    <section id="funcionalidades" className="py-20 sm:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Funcionalidades"
          title="Tudo o que precisas para viajar com tranquilidade."
          description="Uma carteira digital pensada para simplificar a tua rotina universitária."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
          className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {/* Cartão 01 — Carteira Digital */}
          <motion.article
            variants={cardReveal}
            whileHover={{ y: -6 }}
            className="group relative rounded-3xl bg-[#F8F7FC] p-7 border border-[#EAE7F1] hover:border-[#7656D6]/40 transition-all duration-300 hover:shadow-card flex flex-col justify-between"
          >
            <div>
              <motion.div
                whileHover={{ rotate: -6, scale: 1.06 }}
                className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7656D6] to-[#6040BD] text-white flex items-center justify-center shadow-sm mb-5"
              >
                <Wallet className="w-6 h-6" />
              </motion.div>
              <h3 className="font-display text-2xl font-bold text-[#252238]">
                Gere o teu dinheiro.
              </h3>
              <p className="mt-2.5 text-[15.5px] text-[#7B788A] leading-relaxed">
                Consulta o teu saldo, acompanha os teus movimentos e mantém o controlo das tuas
                despesas.
              </p>
            </div>

            {/* Visual interno: Saldo + Cartão + Mini Gráfico */}
            <div className="mt-7 rounded-2xl bg-white p-4 border border-[#EAE7F1] shadow-sm space-y-3 group-hover:border-[#7656D6]/25 transition-colors">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold text-[#7B788A]">Saldo disponível</p>
                  <p className="font-display font-extrabold text-lg text-[#252238]">24.500 Kz</p>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#7656D6] to-[#FF2A85] text-white text-[10px] font-bold">
                  <CreditCard className="w-3 h-3" />
                  Alura Card
                </span>
              </div>
              <div className="h-14 flex items-end gap-1.5 pt-2">
                {CHART_BARS.map((height, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ scaleY: 0.3 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    style={{ height: `${height}%`, transformOrigin: 'bottom' }}
                    className={`flex-1 rounded-t-md transition-colors ${
                      idx === 5
                        ? 'bg-gradient-to-t from-[#7656D6] to-[#FF2A85]'
                        : 'bg-[#EAE7F1] group-hover:bg-[#7656D6]/30'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.article>

          {/* Cartão 02 — Bilhetes Digitais (Destaque central) */}
          <motion.article
            variants={cardReveal}
            whileHover={{ y: -6 }}
            className="group relative rounded-3xl bg-gradient-to-b from-[#252238] to-[#1F1836] p-7 text-white border border-[#7656D6]/30 shadow-card flex flex-col justify-between overflow-hidden"
          >
            <div
              className="pointer-events-none absolute -top-20 -right-20 w-44 h-44 rounded-full bg-[#FF2A85]/20 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative">
              <motion.div
                whileHover={{ rotate: 6, scale: 1.06 }}
                className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF2A85] to-[#7656D6] text-white flex items-center justify-center shadow-glow mb-5"
              >
                <Ticket className="w-6 h-6" />
              </motion.div>
              <h3 className="font-display text-2xl font-bold text-white">
                Compra sem complicações.
              </h3>
              <p className="mt-2.5 text-[15.5px] text-white/75 leading-relaxed">
                Adquire os teus bilhetes de transporte universitário directamente através da
                aplicação.
              </p>
            </div>

            {/* Visual interno: Bilhete digital */}
            <div className="relative mt-7 rounded-2xl bg-white/10 backdrop-blur-md p-4 border border-white/15 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-white/80">Bilhete Digital</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#32B77A]/20 text-[#6EE7B7] text-[10px] font-bold">
                  <CheckCircle2 className="w-3 h-3" />
                  Confirmado
                </span>
              </div>
              <div className="flex items-center justify-between text-sm font-bold">
                <span>Universidade</span>
                <span className="text-[#FF7AB4]">→</span>
                <span>Kilamba</span>
              </div>
              <div className="pt-2 border-t border-dashed border-white/20 flex items-center justify-between">
                <span className="text-[11px] text-white/65">Tarifa estudantil</span>
                <span className="font-display font-extrabold text-base text-white">1.500 Kz</span>
              </div>
            </div>
          </motion.article>

          {/* Cartão 03 — Reservas */}
          <motion.article
            variants={cardReveal}
            whileHover={{ y: -6 }}
            className="group relative rounded-3xl bg-[#F8F7FC] p-7 border border-[#EAE7F1] hover:border-[#FF2A85]/40 transition-all duration-300 hover:shadow-card flex flex-col justify-between"
          >
            <div>
              <motion.div
                whileHover={{ rotate: -6, scale: 1.06 }}
                className="w-12 h-12 rounded-2xl bg-[#FFE8F2] text-[#FF2A85] flex items-center justify-center mb-5"
              >
                <CalendarCheck className="w-6 h-6" />
              </motion.div>
              <h3 className="font-display text-2xl font-bold text-[#252238]">
                Reserva a tua viagem.
              </h3>
              <p className="mt-2.5 text-[15.5px] text-[#7B788A] leading-relaxed">
                Escolhe o percurso, consulta os lugares disponíveis e reserva a tua viagem de forma
                simples.
              </p>
            </div>

            {/* Visual interno: Horário + Rota + Lugar */}
            <div className="mt-7 rounded-2xl bg-white p-4 border border-[#EAE7F1] shadow-sm space-y-2.5 group-hover:border-[#FF2A85]/25 transition-colors">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#252238]">
                  <MapPin className="w-3.5 h-3.5 text-[#7656D6]" />
                  ISPTEC → Maianga
                </span>
                <span className="text-xs font-bold text-[#7656D6]">07:30</span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#7B788A]">
                <span>Lugar seleccionado</span>
                <span className="px-2 py-0.5 rounded-md bg-[#F0ECFC] text-[#7656D6] font-bold">
                  12A
                </span>
              </div>
              <div className="pt-2 border-t border-[#EAE7F1] flex items-center gap-1.5 text-xs font-semibold text-[#32B77A]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Reserva confirmada
              </div>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
