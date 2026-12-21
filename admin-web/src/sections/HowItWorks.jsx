import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2, Compass, UserPlus, Wallet } from 'lucide-react';
import SectionTitle from '../components/landing/SectionTitle';

const STEPS = [
  {
    step: 'Passo 01',
    title: 'Cria a tua conta',
    desc: 'Regista-te na plataforma e configura o teu perfil.',
    icon: UserPlus,
  },
  {
    step: 'Passo 02',
    title: 'Adiciona saldo',
    desc: 'Prepara a tua carteira digital para os pagamentos.',
    icon: Wallet,
  },
  {
    step: 'Passo 03',
    title: 'Escolhe a tua viagem',
    desc: 'Consulta os percursos universitários e selecciona a tua viagem.',
    icon: Compass,
  },
  {
    step: 'Passo 04',
    title: 'Paga e viaja',
    desc: 'Confirma o pagamento e recebe o teu bilhete digital.',
    icon: CheckCircle2,
  },
];

export default function HowItWorks() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 60%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="como-funciona" ref={containerRef} className="py-20 sm:py-28 bg-[#F8F7FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Como funciona"
          title="Começar é tão simples quanto viajar."
          description="Em quatro passos rápidos tens a tua carteira pronta para todas as viagens universitárias."
        />

        <div className="mt-16 relative">
          {/* Linha de progresso animada (desktop) */}
          <div
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-1 bg-[#EAE7F1] rounded-full overflow-hidden"
            aria-hidden="true"
          >
            <motion.div
              style={{ scaleX: lineScale, transformOrigin: 'left' }}
              className="w-full h-full bg-gradient-to-r from-[#7656D6] via-[#A58BEF] to-[#FF2A85]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative z-10">
            {STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.12 }}
                  className="rounded-3xl bg-white p-6 border border-[#EAE7F1] shadow-soft hover:shadow-card transition-all text-center lg:text-left flex flex-col items-center lg:items-start"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7656D6] to-[#FF2A85] text-white flex items-center justify-center shadow-md mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FF2A85]">
                    {item.step}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#252238]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15.5px] text-[#7B788A] leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
