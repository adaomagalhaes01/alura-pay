export type TopUpMethod='Multicaixa Express'|'Referência de pagamento'|'Transferência bancária';
export type TopUpRequest={amount:number;method:TopUpMethod;status:'pending_demo';reference:string};

// Ponto de integração para um prestador autorizado. Esta implementação não altera saldo nem inicia cobranças.
export const walletService={
  async requestTopUp(amount:number,method:TopUpMethod):Promise<TopUpRequest>{
    await new Promise(resolve=>setTimeout(resolve,250));
    return {amount,method,status:'pending_demo',reference:`DEMO-${Date.now().toString().slice(-8)}`};
  },
};
