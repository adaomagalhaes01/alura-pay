import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Bus, CheckCircle2, RefreshCw, Ticket, Wallet } from 'lucide-react';
import PhoneMockup from '../components/landing/PhoneMockup';
import SectionTitle from '../components/landing/SectionTitle';
import { CounterSkeleton, TransactionsSkeleton } from '../components/landing/Skeleton';
import { useAnimatedCounter } from '../hooks/useScrollAnimation';

function AnimatedStat({ icon: Icon, label, target, suffix = '', prefix = '', colorClass, inView }) {
  const count = useAnimatedCounter(target, inView, 1500);
  const formatted = count.toLocaleString('pt-PT');

  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="rounded-2xl bg-white p-5 border border-[#EAE7F1] shadow-soft"
    >
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorClass}`}>
          <Icon className="w-5 h-5" />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#7B788A] bg-[#F8F7FC] px-2 py-0.5 rounded-full">
          Demo
        </span>
      </div>
      <div className="font-display text-2xl sm:text-[26px] font-extrabold text-[#252238]">
        {prefix}
        {formatted}
        {suffix}
      </div>
      <p className="text-xs text-[#7B788A] mt-1 font-medium">{label}</p>
    </motion.div>
  );
}

const DEMO_TXS = [
  { route: 'Campus Camama → Kilamba', time: 'Hoje · 08:15', amount: '-1.500 Kz' },
  { route: 'Talatona → Maianga', time: 'Ontem · 17:40', amount: '-1.200 Kz' },
];

export default function PlatformOverview() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });
  const [loading, setLoading] = useState(false);

  const handleRefreshDemo = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 750);
  };

  useEffect(() => {
    // Brief initial skeleton when first scrolled into view
    if (!inView) return;
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 550);
    return () => clearTimeout(t);
  }, [inView]);

  return (
    <section id="visao-geral" ref={sectionRef} className="py-20 sm:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Esquerda: Smartphone inclinado */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <PhoneMockup tilt floating simulateLoading={false} />
          </motion.div>

          {/* Direita: Título + Indicadores animados + Transacções */}
          <div className="lg:col-span-7">
            <SectionTitle
              align="left"
              eyebrow="Plataforma"
              title="Uma carteira. Todas as tuas viagens."
              description="Controla o teu saldo, acompanha as tuas viagens e gere os teus bilhetes sem sair da Alura Pay."
            />

            <div className="mt-4 flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs text-[#7B788A]">
                Indicadores ilustrativos de demonstração
              </span>
              <button
                type="button"
                onClick={handleRefreshDemo}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7656D6] hover:text-[#FF2A85] transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                Simular carregamento
              </button>
            </div>

            {loading ? (
              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <CounterSkeleton />
                  <CounterSkeleton />
                  <CounterSkeleton />
                  <CounterSkeleton />
                </div>
                <TransactionsSkeleton rows={2} />
              </div>
            ) : (
              <>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <AnimatedStat
                    icon={Wallet}
                    label="Saldo disponível (demo)"
                    target={24500}
                    suffix=" Kz"
                    colorClass="bg-[#F0ECFC] text-[#7656D6]"
                    inView={inView}
                  />
                  <AnimatedStat
                    icon={Bus}
                    label="Viagens realizadas (demo)"
                    target={48}
                    colorClass="bg-[#FFE8F2] text-[#FF2A85]"
                    inView={inView}
                  />
                  <AnimatedStat
                    icon={Ticket}
                    label="Bilhetes adquiridos (demo)"
                    target={52}
                    colorClass="bg-[#EAF2FF] text-[#5B9BEE]"
                    inView={inView}
                  />
                  <AnimatedStat
                    icon={CheckCircle2}
                    label="Transacções concluídas (demo)"
                    target={64}
                    colorClass="bg-[#EAF7F1] text-[#32B77A]"
                    inView={inView}
                  />
                </div>

                {/* Cartões de transacções que aparecem gradualmente */}
                <div className="mt-5 space-y-2.5">
                  {DEMO_TXS.map((tx, i) => (
                    <motion.div
                      key={tx.route}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 * (i + 1), duration: 0.45 }}
                      className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F8F7FC] border border-[#EAE7F1]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-white border border-[#EAE7F1] flex items-center justify-center text-[#7656D6]">
                          <Bus className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#252238]">{tx.route}</p>
                          <p className="text-xs text-[#7B788A]">{tx.time}</p>
                        </div>
                      </div>
                      <span className="font-display font-bold text-sm text-[#252238]">
                        {tx.amount}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
