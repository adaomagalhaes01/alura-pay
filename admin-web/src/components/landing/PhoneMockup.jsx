import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Bus, CreditCard, QrCode, Ticket, Wifi } from 'lucide-react';
import { PhoneSkeleton } from './Skeleton';

export default function PhoneMockup({
  tilt = false,
  floating = true,
  simulateLoading = true,
  className = '',
  onBuyClick,
}) {
  const [loading, setLoading] = useState(simulateLoading);

  useEffect(() => {
    if (!simulateLoading) return;
    const timer = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(timer);
  }, [simulateLoading]);

  if (loading) {
    return (
      <div className={`relative flex justify-center ${className}`}>
        <PhoneSkeleton />
      </div>
    );
  }

  return (
    <motion.div
      animate={
        floating
          ? {
              y: [0, -10, 0],
            }
          : undefined
      }
      transition={
        floating
          ? { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
          : undefined
      }
      className={`relative select-none ${className}`}
      style={tilt ? { perspective: 1200 } : undefined}
    >
      <motion.div
        whileHover={{ rotateY: tilt ? 3 : 2, rotateX: -2 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className={`relative w-[280px] sm:w-[322px] rounded-[46px] sm:rounded-[48px] bg-gradient-to-b from-[#2B224A] to-[#1A1330] p-[10px] sm:p-[11px] shadow-[0_32px_70px_-15px_rgba(37,34,56,0.38)] border border-white/15 ${
          tilt ? 'lg:-rotate-6' : ''
        }`}
      >
        {/* Subtle glass reflection */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[46px] sm:rounded-[48px] bg-gradient-to-tr from-transparent via-white/10 to-white/20 opacity-40"
          aria-hidden="true"
        />

        <div className="relative bg-[#F8F7FC] rounded-[36px] sm:rounded-[38px] overflow-hidden px-3.5 sm:px-4 pt-3.5 pb-5 sm:pb-6 min-h-[560px] sm:min-h-[655px] flex flex-col justify-between">
          <div>
            {/* Dynamic island / speaker */}
            <div className="w-24 h-5 mx-auto mb-5 rounded-full bg-[#18122B] flex items-center justify-end px-2.5">
              <span className="w-2 h-2 rounded-full bg-[#7656D6]/60" />
            </div>

            {/* Student header */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7B788A]">
                  Estudante · UAN
                </p>
                <h3 className="font-display font-bold text-[17px] text-[#252238]">
                  Mateus Kilamba
                </h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7656D6] to-[#FF2A85] p-[2px]">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-xs font-extrabold text-[#7656D6]">
                  MK
                </div>
              </div>
            </div>

            {/* Digital Alura Pay Card */}
            <div className="relative overflow-hidden rounded-2xl p-5 text-white bg-gradient-to-br from-[#7656D6] via-[#6040BD] to-[#FF2A85] shadow-[0_14px_28px_-8px_rgba(118,86,214,0.5)] mb-5">
              <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-white/10" />
              <div className="absolute -left-6 -bottom-10 w-24 h-24 rounded-full bg-[#5B9BEE]/20" />
              <div className="relative flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-white/80">Saldo disponível</span>
                <Wifi className="w-4 h-4 text-white/80 rotate-90" />
              </div>
              <div className="relative font-display font-extrabold text-[27px] tracking-tight mb-4">
                24.500 <span className="text-sm font-semibold text-white/85">Kz</span>
              </div>
              <div className="relative flex items-center justify-between text-[11px] text-white/85 pt-3 border-t border-white/15">
                <span className="flex items-center gap-1.5 font-semibold">
                  <CreditCard className="w-3.5 h-3.5" />
                  ALURA Pay Card
                </span>
                <span className="tracking-widest font-mono">•••• 4829</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-2.5 mb-5">
              <button
                type="button"
                onClick={onBuyClick}
                className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-[#252238] text-white text-xs font-semibold hover:bg-[#7656D6] transition-colors"
              >
                <Ticket className="w-3.5 h-3.5 text-[#FF2A85]" />
                Comprar bilhete
              </button>
              <div className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-white border border-[#EAE7F1] text-[#252238] text-xs font-semibold">
                <QrCode className="w-3.5 h-3.5 text-[#7656D6]" />
                Validar QR
              </div>
            </div>

            {/* Latest transactions & travel history */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-bold text-[#252238]">Últimas viagens</span>
                <span className="text-[11px] font-semibold text-[#7656D6]">Ver tudo</span>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#EAE7F1]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-[#F0ECFC] text-[#7656D6] flex items-center justify-center">
                      <Bus className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#252238] leading-tight">
                        Camama → Kilamba
                      </p>
                      <p className="text-[10.5px] text-[#7B788A]">Hoje · 07:45</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#252238]">-1.500 Kz</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#EAE7F1]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-[#EAF7F1] text-[#32B77A] flex items-center justify-center">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#252238] leading-tight">
                        Carregamento
                      </p>
                      <p className="text-[10.5px] text-[#7B788A]">Ontem · Carteira</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#32B77A]">+10.000 Kz</span>
                </div>
              </div>
            </div>
          </div>

          {/* Home indicator */}
          <div className="w-28 h-1 mx-auto mt-4 rounded-full bg-[#252238]/20" aria-hidden="true" />
        </div>
      </motion.div>
    </motion.div>
  );
}
