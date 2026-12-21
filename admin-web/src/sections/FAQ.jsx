import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SectionTitle from '../components/landing/SectionTitle';

const FAQS = [
  {
    q: 'O que é a Alura Pay?',
    a: 'A Alura Pay é uma carteira digital desenvolvida para facilitar os pagamentos de transportes universitários em Angola, permitindo gerir saldo, comprar bilhetes, reservar viagens e validar o embarque por QR Code.',
  },
  {
    q: 'Como posso adicionar saldo?',
    a: 'Podes carregar a tua carteira digital directamente na aplicação através das opções de carregamento disponíveis, acompanhando o saldo actualizado em Kwanzas (Kz).',
  },
  {
    q: 'Como comprar um bilhete?',
    a: 'Basta escolheres a tua rota universitária, seleccionar o horário pretendido e confirmar o pagamento com o saldo da tua carteira Alura Pay. O bilhete digital fica disponível de imediato.',
  },
  {
    q: 'Como funciona a reserva de viagens?',
    a: 'Na área de reservas, consultas os horários e lugares disponíveis para o teu percurso, seleccionas o teu lugar e garantes a tua viagem antes de chegar ao ponto de embarque.',
  },
  {
    q: 'Como utilizo o QR Code?',
    a: 'Após a compra ou reserva, cada bilhete gera um QR Code único na aplicação. Ao embarcar, basta apresentar o código para validação rápida.',
  },
  {
    q: 'Posso consultar o meu histórico de pagamentos?',
    a: 'Sim. Todos os carregamentos, compras de bilhetes e reservas ficam registados no teu histórico de transacções com data, rota e valor em Kz.',
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="py-20 sm:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Perguntas Frequentes"
          title="Tens alguma dúvida?"
          description="Encontra respostas rápidas sobre como utilizar a Alura Pay no teu dia-a-dia universitário."
        />

        <div className="mt-12 space-y-3.5">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? 'bg-[#F8F7FC] border-[#7656D6]/35'
                    : 'bg-white border-[#EAE7F1] hover:border-[#7656D6]/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-display font-bold text-[17px] sm:text-lg text-[#252238]">{item.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      isOpen ? 'bg-[#7656D6] text-white' : 'bg-[#F8F7FC] text-[#7B788A]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.span>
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
                      <p className="px-6 pb-5 text-[15.5px] text-[#7B788A] leading-relaxed">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
