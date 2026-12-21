import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  CreditCard,
  History,
  ShieldCheck,
  Smartphone,
  Ticket,
  Wallet,
} from 'lucide-react';
import SectionTitle from '../components/landing/SectionTitle';
import ScrollReveal from '../components/landing/ScrollReveal';

const STEPS = [
  { id: 1, title: 'Seleccionar bilhete', detail: 'Rota UAN → Talatona', icon: Ticket },
  { id: 2, title: 'Confirmar valor', detail: '1.500 Kz · Tarifa estudante', icon: Wallet },
  { id: 3, title: 'Autorizar pagamento', detail: 'Carteira Alura Pay', icon: ShieldCheck },
  { id: 4, title: 'Receber confirmação', detail: 'Bilhete & QR prontos', icon: CheckCircle2 },
];

const METHODS = [
  {
    name: 'Carteira Alura Pay',
    desc: 'Saldo instantâneo para viagens',
    icon: Wallet,
    badge: 'Principal',
    color: 'from-[#7656D6] to-[#6040BD]',
  },
  {
    name: 'Multicaixa Express',
    desc: 'Referência de carregamento',
    icon: Smartphone,
    badge: 'Suportado',
    color: 'from-[#FF2A85] to-[#E11D74]',
  },
  {
    name: 'Pagamentos digitais',
    desc: 'Validação sem numerário',
    icon: CreditCard,
    badge: 'Rápido',
    color: 'from-[#5B9BEE] to-[#3B7DDD]',
  },
  {
    name: 'Histórico de transacções',
    desc: 'Recibos e movimentos claros',
    icon: History,
    badge: 'Transparente',
    color: 'from-[#32B77A] to-[#239660]',
  },
];

export default function PaymentMethods() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % STEPS.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 sm:py-28 bg-[#F8F7FC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Pagamentos"
          title="Os teus pagamentos, sem complicações."
          description="Centraliza os teus pagamentos e acompanha cada movimento com transparência."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Esquerda: Composição de cartões e métodos */}
          <ScrollReveal className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {METHODS.map((method, idx) => {
              const Icon = method.icon;
              return (
                <motion.div
                  key={method.name}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl bg-white p-5 border border-[#EAE7F1] shadow-soft hover:shadow-card transition-all"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${method.color} text-white flex items-center justify-center shadow-sm`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#F8F7FC] border border-[#EAE7F1] text-[11px] font-bold text-[#7B788A]">
                      {method.badge}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#252238]">{method.name}</h3>
                  <p className="mt-1 text-sm text-[#7B788A]">{method.desc}</p>
                  {idx === 0 && (
                    <div className="mt-3 pt-3 border-t border-[#EAE7F1] flex items-center justify-between text-xs">
                      <span className="text-[#7B788A]">Disponível</span>
                      <span className="font-bold text-[#7656D6]">24.500 Kz</span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </ScrollReveal>

          {/* Direita: Demonstração visual sequencial de uma transacção */}
          <ScrollReveal delay={0.12} className="lg:col-span-6">
            <div className="rounded-3xl bg-white p-6 sm:p-8 border border-[#EAE7F1] shadow-card">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF2A85]">
                    Fluxo em tempo real (Demonstração)
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#252238] mt-1">
                    Como decorre cada pagamento
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#F0ECFC] text-[#7656D6] text-xs font-bold">
                  Etapa {activeStep + 1}/4
                </span>
              </div>

              <div className="space-y-3">
                {STEPS.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = index === activeStep;
                  const isDone = index < activeStep;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveStep(index)}
                      className={`w-full text-left flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${
                        isActive
                          ? 'bg-gradient-to-r from-[#F0ECFC] to-[#FFE8F2]/60 border-[#7656D6]/40 shadow-sm'
                          : 'bg-[#F8F7FC]/60 border-[#EAE7F1] hover:bg-[#F8F7FC]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                            isActive
                              ? 'bg-gradient-to-br from-[#7656D6] to-[#FF2A85] text-white'
                              : isDone
                              ? 'bg-[#EAF7F1] text-[#32B77A]'
                              : 'bg-white text-[#7B788A] border border-[#EAE7F1]'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-display font-bold text-sm text-[#252238]">
                            {step.id}. {step.title}
                          </p>
                          <p className="text-xs text-[#7B788A]">{step.detail}</p>
                        </div>
                      </div>
                      {isActive && (
                        <motion.span
                          layoutId="payment-step-indicator"
                          className="w-2.5 h-2.5 rounded-full bg-[#FF2A85]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
