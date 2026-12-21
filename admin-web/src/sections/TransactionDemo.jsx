import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  QrCode,
  RotateCcw,
  ShieldCheck,
  Ticket,
} from 'lucide-react';
import Button from '../components/landing/Button';
import SectionTitle from '../components/landing/SectionTitle';
import { TicketSkeleton } from '../components/landing/Skeleton';

const ROUTES = [
  { id: 'uan-kilamba', origin: 'Universidade (UAN)', destination: 'Residência (Kilamba)', price: 1500 },
  { id: 'isptec-maianga', origin: 'ISPTEC (Talatona)', destination: 'Maianga', price: 1200 },
  { id: 'ucan-benfica', origin: 'UCAN', destination: 'Benfica', price: 1400 },
  { id: 'unipiaget-ingombota', origin: 'UniPiaget (Viana)', destination: 'Ingombota', price: 1600 },
];

const TIMES = ['07:30', '09:00', '13:30', '17:45'];
const SEATS = ['10A', '12B', '14B', '18C'];

export default function TransactionDemo() {
  const [selectedRoute, setSelectedRoute] = useState(ROUTES[0]);
  const [selectedTime, setSelectedTime] = useState(TIMES[0]);
  const [selectedSeat, setSelectedSeat] = useState(SEATS[2]);
  const [step, setStep] = useState('select'); // 'select' | 'processing' | 'confirmed'

  const handleBuy = () => {
    setStep('processing');
    setTimeout(() => {
      setStep('confirmed');
    }, 1500);
  };

  const handleReset = () => {
    setStep('select');
  };

  return (
    <section id="demo" className="py-20 sm:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Experiência Interactiva"
          title="Experimenta comprar o teu bilhete em segundos."
          description="Selecciona uma rota universitária, escolhe o horário e visualiza o teu bilhete digital com QR Code."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Controlos interactivos à esquerda */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl bg-[#F8F7FC] p-6 sm:p-8 border border-[#EAE7F1] space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#7B788A] mb-3">
                  1. Seleccionar rota
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ROUTES.map((route) => {
                    const active = selectedRoute.id === route.id;
                    return (
                      <button
                        key={route.id}
                        type="button"
                        disabled={step === 'processing'}
                        onClick={() => {
                          setSelectedRoute(route);
                          if (step === 'confirmed') setStep('select');
                        }}
                        className={`p-3.5 rounded-2xl border text-left transition-all ${
                          active
                            ? 'bg-white border-[#7656D6] shadow-sm ring-2 ring-[#7656D6]/15'
                            : 'bg-white/60 border-[#EAE7F1] hover:bg-white'
                        }`}
                      >
                        <p className="text-xs font-bold text-[#252238] truncate">
                          {route.origin} → {route.destination}
                        </p>
                        <p className="text-xs font-extrabold text-[#FF2A85] mt-1">
                          {route.price.toLocaleString('pt-PT')} Kz
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#7B788A] mb-2.5">
                    2. Horário
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TIMES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        disabled={step === 'processing'}
                        onClick={() => {
                          setSelectedTime(t);
                          if (step === 'confirmed') setStep('select');
                        }}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                          selectedTime === t
                            ? 'bg-[#7656D6] text-white border-[#7656D6]'
                            : 'bg-white text-[#252238] border-[#EAE7F1] hover:border-[#7656D6]/40'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#7B788A] mb-2.5">
                    3. Escolher lugar
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SEATS.map((seat) => (
                      <button
                        key={seat}
                        type="button"
                        disabled={step === 'processing'}
                        onClick={() => {
                          setSelectedSeat(seat);
                          if (step === 'confirmed') setStep('select');
                        }}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                          selectedSeat === seat
                            ? 'bg-[#FF2A85] text-white border-[#FF2A85]'
                            : 'bg-white text-[#252238] border-[#EAE7F1] hover:border-[#FF2A85]/40'
                        }`}
                      >
                        {seat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EAE7F1] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-[#7B788A]">Total da viagem</span>
                  <p className="font-display text-2xl font-extrabold text-[#252238]">
                    {selectedRoute.price.toLocaleString('pt-PT')} Kz
                  </p>
                </div>
                {step === 'confirmed' ? (
                  <Button variant="outline" onClick={handleReset}>
                    <RotateCcw className="w-4 h-4" />
                    Nova simulação
                  </Button>
                ) : (
                  <Button
                    variant="pink"
                    onClick={handleBuy}
                    disabled={step === 'processing'}
                  >
                    {step === 'processing' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        A processar...
                      </>
                    ) : (
                      <>
                        <Ticket className="w-4 h-4" />
                        Comprar bilhete
                      </>
                    )}
                  </Button>
                )}
              </div>

              <p className="text-[11.5px] text-[#7B788A] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#7656D6] shrink-0" />
                Demonstração visual da experiência — nenhuma transacção financeira real é efectuada.
              </p>
            </div>
          </div>

          {/* Smartphone interactivo à direita */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[296px] sm:max-w-[322px] rounded-[46px] sm:rounded-[48px] bg-gradient-to-b from-[#2B224A] to-[#1A1330] p-[10px] sm:p-[11px] shadow-card border border-white/15">
              <div className="bg-[#F8F7FC] rounded-[36px] sm:rounded-[38px] px-3.5 sm:px-4 pt-3.5 pb-5 sm:pb-6 min-h-[560px] sm:min-h-[650px] flex flex-col justify-between">
                <div>
                  <div className="w-24 h-5 mx-auto mb-4 rounded-full bg-[#18122B]" />

                  <AnimatePresence mode="wait">
                    {step === 'select' && (
                      <motion.div
                        key="select"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-3.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#7656D6] uppercase tracking-wider">
                            Resumo do bilhete
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-[#F0ECFC] text-[#7656D6] text-[10px] font-bold">
                            Pronto
                          </span>
                        </div>

                        <div className="rounded-2xl bg-white p-4 border border-[#EAE7F1] space-y-3">
                          <div className="flex items-start gap-2.5">
                            <MapPin className="w-4 h-4 text-[#FF2A85] mt-0.5 shrink-0" />
                            <div>
                              <p className="text-[11px] text-[#7B788A]">Origem → Destino</p>
                              <p className="text-sm font-bold text-[#252238]">
                                {selectedRoute.origin} → {selectedRoute.destination}
                              </p>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#EAE7F1]">
                            <div>
                              <p className="text-[10px] text-[#7B788A]">Horário</p>
                              <p className="text-xs font-bold text-[#252238] flex items-center gap-1 mt-0.5">
                                <Clock className="w-3.5 h-3.5 text-[#7656D6]" />
                                {selectedTime}
                              </p>
                            </div>
                            <div>
                              <p className="text-[10px] text-[#7B788A]">Lugar</p>
                              <p className="text-xs font-bold text-[#252238] mt-0.5">
                                Lugar {selectedSeat}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="rounded-2xl bg-gradient-to-r from-[#7656D6] to-[#6040BD] p-4 text-white">
                          <p className="text-[11px] text-white/80">Valor a confirmar</p>
                          <p className="font-display text-2xl font-extrabold mt-0.5">
                            {selectedRoute.price.toLocaleString('pt-PT')} Kz
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {step === 'processing' && (
                      <motion.div
                        key="processing"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4 py-4"
                      >
                        <div className="flex flex-col items-center text-center gap-2">
                          <div className="w-12 h-12 rounded-2xl bg-[#F0ECFC] text-[#7656D6] flex items-center justify-center">
                            <Loader2 className="w-6 h-6 animate-spin" />
                          </div>
                          <p className="font-display font-bold text-base text-[#252238]">
                            A validar pagamento...
                          </p>
                          <p className="text-xs text-[#7B788A]">
                            A emitir bilhete digital e QR Code
                          </p>
                        </div>
                        <TicketSkeleton />
                      </motion.div>
                    )}

                    {step === 'confirmed' && (
                      <motion.div
                        key="confirmed"
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#32B77A]">
                            <CheckCircle2 className="w-4 h-4" />
                            Pagamento confirmado
                          </span>
                          <span className="text-[10px] font-mono text-[#7B788A]">#ALU-2026</span>
                        </div>

                        <div className="rounded-2xl bg-white p-4 border border-[#EAE7F1] shadow-sm text-center space-y-3">
                          <p className="text-xs font-bold text-[#252238]">
                            {selectedRoute.origin} → {selectedRoute.destination}
                          </p>
                          <div className="flex justify-center gap-4 text-[11px] text-[#7B788A]">
                            <span>{selectedTime}</span>
                            <span>•</span>
                            <span>Lugar {selectedSeat}</span>
                            <span>•</span>
                            <span className="font-bold text-[#252238]">
                              {selectedRoute.price.toLocaleString('pt-PT')} Kz
                            </span>
                          </div>

                          {/* QR Code demonstrativo com efeito scanner */}
                          <div className="relative mx-auto w-36 h-36 rounded-2xl bg-[#F8F7FC] border-2 border-dashed border-[#7656D6]/40 flex items-center justify-center overflow-hidden">
                            <QrCode className="w-24 h-24 text-[#252238]" strokeWidth={1.6} />
                            <div
                              className="animate-scan-line absolute inset-x-2 top-2 h-0.5 bg-gradient-to-r from-transparent via-[#FF2A85] to-transparent shadow-[0_0_8px_#FF2A85]"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="text-[10px] font-semibold text-[#7656D6]">
                            QR Code demonstrativo · Apresenta no embarque
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Button
                  variant={step === 'confirmed' ? 'outline' : 'primary'}
                  size="sm"
                  className="w-full mt-4"
                  onClick={step === 'confirmed' ? handleReset : handleBuy}
                  disabled={step === 'processing'}
                >
                  {step === 'confirmed' ? 'Simular outro bilhete' : 'Comprar bilhete'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
