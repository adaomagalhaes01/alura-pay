export type TopUpRequest={amount:number;status:'unavailable';message:string}|{amount:number;status:'pending_demo';reference:string};
import { localStore } from './localStore';

// Ponto de integração para um prestador autorizado. Esta implementação não altera saldo nem inicia cobranças.
export const walletService={
  async requestTopUp(amount:number):Promise<TopUpRequest>{
    return {amount,status:'unavailable',message:'Nenhum prestador financeiro está configurado.'};
  },
  async payForDemoReservation(input:Parameters<typeof localStore.completeDemoReservation>[0]){return localStore.completeDemoReservation(input)},
};
