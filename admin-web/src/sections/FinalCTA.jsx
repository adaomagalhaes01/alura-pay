import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, CreditCard, QrCode, Wifi } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/landing/Button';
import StoreButtons from '../components/landing/StoreButtons';

export default function FinalCTA() {
  const navigate = useNavigate();

  return (
    <section className="py-16 sm:py-24 bg-[#F8F7FC] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden bg-gradient-to-br from-[#7656D6] via-[#6040BD] to-[#FF2A85] p-6 sm:p-12 lg:p-16 text-white shadow-[0_30px_80px_-20px_rgba(118,86,214,0.5)]">
          {/* Decorative glow orbs */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/15 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#1F1836]/30 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-display text-3xl sm:text-4xl lg:text-[52px] font-extrabold tracking-[-0.03em] leading-[1.1]"
              >
                A tua próxima viagem começa aqui.
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-4 text-base sm:text-[19px] text-white/85 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              >
                Descobre uma nova forma de gerir os teus pagamentos e simplificar a tua mobilidade
                universitária.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.18 }}
                className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              >
                <Button variant="white" size="lg" onClick={() => navigate('/login')} className="w-full sm:w-auto">
                  Começar agora
                  <ArrowRight className="w-4 h-4 text-[#FF2A85]" />
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.24 }}
                className="mt-6"
              >
                <StoreButtons variant="light" />
              </motion.div>
            </div>

            {/* Mockup smartphone com cartão Alura Pay + flutuantes */}
            <div className="lg:col-span-5 relative flex justify-center">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-full max-w-[260px] sm:max-w-[288px] rounded-[36px] bg-[#1F1836] p-2.5 shadow-2xl border border-white/20"
              >
                <div className="rounded-[28px] bg-white p-4 text-[#252238] space-y-3">
                  <div className="w-16 h-4 mx-auto rounded-full bg-[#1F1836]/10" />
                  <div className="rounded-2xl bg-gradient-to-br from-[#7656D6] to-[#FF2A85] p-4 text-white">
                    <div className="flex items-center justify-between text-[10px] text-white/80">
                      <span className="flex items-center gap-1 font-bold">
                        <CreditCard className="w-3.5 h-3.5" />
                        ALURA Pay
                      </span>
                      <Wifi className="w-3.5 h-3.5 rotate-90" />
                    </div>
                    <p className="mt-3 font-display text-xl font-extrabold">24.500 Kz</p>
                    <p className="text-[10px] text-white/80 mt-1">Carteira Universitária</p>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#F8F7FC] border border-[#EAE7F1]">
                    <div className="flex items-center gap-2">
                      <QrCode className="w-5 h-5 text-[#7656D6]" />
                      <span className="text-xs font-bold">Embarque QR</span>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#32B77A]" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
