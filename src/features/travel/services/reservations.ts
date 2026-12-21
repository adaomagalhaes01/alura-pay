import { walletService } from '../../../services/wallet';
import { localStore, type DemoReservation } from '../../../services/localStore';
import { seatReservationService } from './seatReservations';
import type { VehicleLayout } from './vehicleLayouts';

export type DemoReservationInput={idempotencyKey:string;tripId:string;providerName:string;origin:string;destination:string;date:string;departure:string;arrival:string|null;seats:string[];amount:number};
export type ConfirmDemoResult={ok:boolean;reason?:'seat_unavailable'|'insufficient_balance'|'account_missing';message?:string;reservation?:DemoReservation;balance?:number};

// Este fluxo demonstra a experiência local. Reserva e pagamento reais exigem
// uma operação transaccional no backend do operador e do prestador financeiro.
export const reservationService={
  async confirmDemoReservation(input:DemoReservationInput,layout:VehicleLayout,owner:string):Promise<ConfirmDemoResult>{
    const existing=localStore.getReservations().find(item=>item.idempotencyKey===input.idempotencyKey);if(existing)return {ok:true,reservation:existing,balance:localStore.getDemoBalance()??0};
    if(!localStore.getAccount())return {ok:false,reason:'account_missing',message:'Não existe um perfil de passageiro neste dispositivo.'};
    const balance=localStore.getDemoBalance()??0;if(balance<input.amount)return {ok:false,reason:'insufficient_balance',message:'Saldo insuficiente para concluir esta reserva.'};
    if(!seatReservationService.commitHolds(input.tripId,layout,owner,input.seats))return {ok:false,reason:'seat_unavailable',message:'Um ou mais lugares já não estão disponíveis. Escolhe outros lugares.'};
    const payment=await walletService.payForDemoReservation(input);
    if(!payment.ok){seatReservationService.releaseCommitted(input.tripId,input.seats);return {ok:false,reason:payment.message==='Saldo insuficiente.'?'insufficient_balance':'account_missing',message:payment.message}}
    return {ok:true,reservation:payment.reservation,balance:payment.balance};
  },
};
