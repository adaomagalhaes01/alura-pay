import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Play,
  QrCode,
  ShieldCheck,
  Sparkles,
  Ticket,
  Wallet,
} from 'lucide-react';
import Button from '../components/landing/Button';
import PhoneMockup from '../components/landing/PhoneMockup';
import FloatingNotification from '../components/landing/FloatingNotification';
import StoreButtons from '../components/landing/StoreButtons';
import { fadeUpVariant } from '../hooks/useScrollAnimation';

export default function Hero() {
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Multi-depth parallax transforms (disabled when reduced-motion is preferred)
  const bgY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, 90]);
  const phoneY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, -55]);
  const cardFastY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, -95]);
  const cardSlowY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, 45]);

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative pt-24 pb-16 sm:pt-36 sm:pb-28 overflow-hidden bg-[#F8F7FC]"
    >
      {/* Animated background mesh gradients with parallax */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="animate-gradient-float absolute -top-28 -left-24 w-[480px] h-[480px] rounded-full bg-gradient-to-br from-[#7656D6]/20 via-[#A58BEF]/15 to-transparent blur-3xl" />
        <div className="animate-gradient-float absolute top-20 -right-24 w-[460px] h-[460px] rounded-full bg-gradient-to-bl from-[#FF2A85]/16 via-[#5B9BEE]/15 to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-[380px] h-[260px] rounded-full bg-[#5B9BEE]/10 blur-3xl" />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Lado esquerdo: Textos e CTAs */}
          <motion.div
            initial="hidden"
            animate="visible"
            className="lg:col-span-5 text-center lg:text-left z-10"
          >
            <motion.div
              variants={fadeUpVariant}
              custom={0}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#EAE7F1] shadow-sm mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-[#FF2A85] animate-pulse" />
              <span className="text-[11px] font-extrabold tracking-[0.14em] uppercase text-[#7656D6]">
                PAYMENTS MADE SIMPLE
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUpVariant}
              custom={0.08}
              className="font-display text-[34px] sm:text-5xl xl:text-[62px] font-extrabold tracking-[-0.035em] leading-[1.08] text-[#252238]"
            >
              A tua{' '}
              <span className="bg-gradient-to-r from-[#7656D6] via-[#6040BD] to-[#FF2A85] bg-clip-text text-transparent">
                mobilidade universitária
              </span>
              , agora mais simples.
            </motion.h1>

            <motion.p
              variants={fadeUpVariant}
              custom={0.16}
              className="mt-5 text-base sm:text-[19.5px] text-[#7B788A] leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              Esquece as filas e os pagamentos complicados. Com a Alura Pay, compra bilhetes,
              reserva viagens e gere os teus pagamentos universitários num único lugar.
            </motion.p>

            <motion.div
              variants={fadeUpVariant}
              custom={0.24}
              className="mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5"
            >
              <Button variant="primary" size="lg" onClick={() => scrollTo('#demo')} className="w-full sm:w-auto">
                Começar agora
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollTo('#como-funciona')}
                className="w-full sm:w-auto"
              >
                <Play className="w-4 h-4 text-[#FF2A85] fill-[#FF2A85]" />
                Descobrir como funciona
              </Button>
            </motion.div>

            <motion.div
              variants={fadeUpVariant}
              custom={0.3}
              className="mt-6"
            >
              <StoreButtons variant="dark" />
            </motion.div>

            <motion.div
              variants={fadeUpVariant}
              custom={0.36}
              className="mt-6 flex items-center justify-center lg:justify-start gap-2.5 text-[14.5px] text-[#7B788A]"
            >
              <ShieldCheck className="w-4 h-4 text-[#32B77A] shrink-0" />
              <span>Uma nova forma de viver a mobilidade universitária.</span>
            </motion.div>
          </motion.div>

          {/* Centro + Lado Direito: Smartphone + Elementos Financeiros Flutuantes */}
          <div className="lg:col-span-7 relative flex flex-col items-center justify-center sm:min-h-[600px]">
            {/* Halo decorativo */}
            <div
              className="absolute w-[280px] h-[280px] sm:w-[430px] sm:h-[430px] rounded-full bg-gradient-to-tr from-[#7656D6]/15 via-[#FF2A85]/10 to-[#5B9BEE]/15 blur-2xl"
              aria-hidden="true"
            />

            {/* Smartphone central com parallax próprio */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{ y: phoneY }}
              className="relative z-20"
            >
              <PhoneMockup onBuyClick={() => scrollTo('#demo')} />
            </motion.div>

            {/* Mobile compact financial cards */}
            <div className="grid grid-cols-2 gap-3 w-full max-w-sm mt-6 sm:hidden relative z-20">
              <div className="rounded-2xl bg-white p-3.5 shadow-soft border border-[#EAE7F1]">
                <div className="flex items-center gap-2 mb-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#32B77A] shrink-0" />
                  <span className="text-[11px] font-bold text-[#252238]">Confirmado</span>
                </div>
                <p className="font-display font-extrabold text-sm text-[#252238]">1.500 Kz</p>
                <p className="text-[10.5px] text-[#7B788A]">Viagem universitária</p>
              </div>
              <div className="rounded-2xl bg-white p-3.5 shadow-soft border border-[#EAE7F1]">
                <div className="flex items-center gap-2 mb-1.5">
                  <QrCode className="w-4 h-4 text-[#7656D6] shrink-0" />
                  <span className="text-[11px] font-bold text-[#252238]">QR Code</span>
                </div>
                <p className="font-display font-extrabold text-sm text-[#252238]">Lugar 14B</p>
                <p className="text-[10.5px] text-[#7B788A]">Embarque rápido</p>
              </div>
            </div>

            {/* 1. Cartão de pagamento aprovado (topo direito) */}
            <motion.div
              style={{ y: cardFastY }}
              className="hidden sm:block absolute top-6 right-0 xl:-right-4 z-30"
            >
              <FloatingNotification delay={0.35} floatY={9}>
                <div className="w-64 rounded-2xl bg-white/95 backdrop-blur-md p-4 shadow-card border border-[#EAE7F1]">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#EAF7F1] text-[#32B77A] flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#252238]">Pagamento concluído</p>
                        <p className="text-[11px] text-[#7B788A]">Viagem universitária</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-[#EAF7F1] text-[#32B77A] text-[10px] font-bold">
                      Confirmado
                    </span>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-[#EAE7F1] flex items-center justify-between">
                    <span className="text-[11px] text-[#7B788A]">Valor pago</span>
                    <span className="font-display font-extrabold text-sm text-[#252238]">
                      1.500 Kz
                    </span>
                  </div>
                </div>
              </FloatingNotification>
            </motion.div>

            {/* 2. Notificação de bilhete comprado (esquerda superior) */}
            <motion.div
              style={{ y: cardSlowY }}
              className="hidden md:block absolute top-16 left-0 xl:-left-6 z-30"
            >
              <FloatingNotification delay={0.48} floatY={7} duration={5.2}>
                <div className="rounded-2xl bg-white/95 backdrop-blur-md px-4 py-3 shadow-soft border border-[#EAE7F1] flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#FFE8F2] text-[#FF2A85] flex items-center justify-center">
                    <Ticket className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#252238]">Bilhete comprado</p>
                    <p className="text-[11px] text-[#7B788A]">UAN → Kilamba · 08:00</p>
                  </div>
                </div>
              </FloatingNotification>
            </motion.div>

            {/* 3. Pequeno cartão de saldo (esquerda inferior) */}
            <motion.div
              style={{ y: cardFastY }}
              className="hidden sm:block absolute bottom-16 left-2 xl:-left-2 z-30"
            >
              <FloatingNotification delay={0.6} floatY={10} duration={4.8}>
                <div className="rounded-2xl bg-[#252238] text-white px-4 py-3.5 shadow-card border border-white/10 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7656D6] to-[#FF2A85] flex items-center justify-center">
                    <Wallet className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-[10.5px] text-white/70">Carteira Alura</p>
                    <p className="font-display font-extrabold text-sm">24.500 Kz</p>
                  </div>
                </div>
              </FloatingNotification>
            </motion.div>

            {/* 4. Ícone de QR Code (direita meio) */}
            <motion.div
              style={{ y: cardSlowY }}
              className="hidden sm:block absolute top-1/2 -translate-y-1/2 right-2 xl:-right-6 z-30"
            >
              <FloatingNotification delay={0.72} floatY={6} duration={4.2}>
                <div className="rounded-2xl bg-white/95 backdrop-blur-md p-3 shadow-soft border border-[#EAE7F1] flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F0ECFC] text-[#7656D6] flex items-center justify-center">
                    <QrCode className="w-5 h-5" />
                  </div>
                  <div className="pr-1">
                    <p className="text-xs font-bold text-[#252238]">QR Code</p>
                    <p className="text-[10px] text-[#7B788A]">Embarque rápido</p>
                  </div>
                </div>
              </FloatingNotification>
            </motion.div>

            {/* 5. Indicador de transacção concluída (direita inferior) */}
            <motion.div
              style={{ y: cardFastY }}
              className="hidden md:block absolute bottom-10 right-4 xl:right-0 z-30"
            >
              <FloatingNotification delay={0.85} floatY={8} duration={5.4}>
                <div className="rounded-full bg-white/95 backdrop-blur-md pl-2.5 pr-4 py-2 shadow-soft border border-[#EAE7F1] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#32B77A]/15 text-[#32B77A] flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-xs font-semibold text-[#252238]">
                    Reserva confirmada · Lugar 14B
                  </span>
                </div>
              </FloatingNotification>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
