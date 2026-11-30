import type { ReservationDraft } from './types';
export type ReservationRequest={reference:string;status:'pending_demo';draft:ReservationDraft};

// A integração futura deve devolver estado confirmado pelo serviço da transportadora.
// Este pedido de demonstração não bloqueia lugar, não cobra e não gera bilhete validável.
export const reservationService={async requestReservation(draft:ReservationDraft):Promise<ReservationRequest>{await new Promise(resolve=>setTimeout(resolve,250));return {reference:`DEMO-${Date.now().toString().slice(-8)}`,status:'pending_demo',draft}}};
