import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import SectionTitle from '../components/landing/SectionTitle';

const TESTIMONIALS = [
  {
    name: 'Carla Mateus',
    university: 'Universidade Agostinho Neto (UAN)',
    initials: 'CM',
    color: 'from-[#7656D6] to-[#6040BD]',
    quote:
      'Deixei de perder tempo nas filas para pagar o transporte. Com o bilhete digital no telemóvel, o embarque é imediato.',
    rating: 5,
  },
  {
    name: 'Dário Manuel',
    university: 'ISPTEC · Talatona',
    initials: 'DM',
    color: 'from-[#FF2A85] to-[#7656D6]',
    quote:
      'Poder reservar o meu lugar com antecedência e controlar quanto gasto por semana na carteira ajuda imenso no meu orçamento.',
    rating: 5,
  },
  {
    name: 'Beatriz Domingos',
    university: 'Universidade Católica de Angola (UCAN)',
    initials: 'BD',
    color: 'from-[#5B9BEE] to-[#7656D6]',
    quote:
      'O histórico de transacções é super claro e o QR Code funciona num instante. Sinto muito mais segurança nas viagens diárias.',
    rating: 5,
  },
  {
    name: 'Hélder Cassoma',
    university: 'Universidade Jean Piaget (UniPiaget)',
    initials: 'HC',
    color: 'from-[#32B77A] to-[#5B9BEE]',
    quote:
      'Interface moderna e muito fácil de usar. Tudo o que preciso para ir e voltar das aulas está num único lugar.',
    rating: 5,
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  return (
    <section className="py-20 sm:py-28 bg-[#F8F7FC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionTitle
            align="left"
            eyebrow="Comunidade"
            title="Uma experiência pensada para estudantes."
            description="Exemplos ilustrativos de como a Alura Pay transforma o dia-a-dia universitário."
          />

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Testemunho anterior"
              className="w-11 h-11 rounded-xl bg-white border border-[#EAE7F1] flex items-center justify-center text-[#252238] hover:border-[#7656D6] hover:text-[#7656D6] transition-colors shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Próximo testemunho"
              className="w-11 h-11 rounded-xl bg-white border border-[#EAE7F1] flex items-center justify-center text-[#252238] hover:border-[#7656D6] hover:text-[#7656D6] transition-colors shadow-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="mt-12 overflow-hidden">
          <motion.div
            animate={{ x: `-${index * 100}%` }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="flex md:hidden"
          >
            {TESTIMONIALS.map((item) => (
              <div key={item.name} className="w-full shrink-0 px-1">
                <TestimonialCard item={item} />
              </div>
            ))}
          </motion.div>

          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <TestimonialCard item={item} highlighted={idx === index} />
              </motion.div>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-[#7B788A]">
          Conteúdo demonstrativo ilustrativo da experiência estudantil.
        </p>
      </div>
    </section>
  );
}

function TestimonialCard({ item, highlighted = false }) {
  return (
    <div
      className={`h-full rounded-3xl bg-white p-6 border transition-all duration-300 flex flex-col justify-between ${
        highlighted
          ? 'border-[#7656D6]/50 shadow-card'
          : 'border-[#EAE7F1] shadow-soft hover:shadow-card'
      }`}
    >
      <div>
        <div className="flex items-center gap-1 mb-4">
          {Array.from({ length: item.rating }).map((_, i) => (
            <Star key={i} className="w-4 h-4 text-[#FF2A85] fill-[#FF2A85]" />
          ))}
        </div>
        <p className="text-[15.5px] text-[#252238] leading-relaxed">“{item.quote}”</p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#EAE7F1] flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-full bg-gradient-to-br ${item.color} text-white font-bold text-xs flex items-center justify-center shrink-0`}
        >
          {item.initials}
        </div>
        <div className="min-w-0">
          <p className="text-[15px] font-bold text-[#252238] truncate">{item.name}</p>
          <p className="text-xs text-[#7B788A] truncate">{item.university}</p>
        </div>
      </div>
    </div>
  );
}
