export type AuthResult={ok:boolean;message?:string};
export type AccountData={name:string;email:string;phone:string;password:string;institutionId?:string;institutionName?:string;course?:string;campus?:string};
import { localStore } from './localStore';
// Camada simulada para desenvolvimento. Substituir por API; nenhum segredo é guardado aqui.
export const authService={
  // Acesso aberto de demonstração solicitado para testes locais; não autentica utilizadores reais.
  async signIn(_identifier:string,_password:string):Promise<AuthResult>{return {ok:true}},
  // Conta de demonstração local; a palavra-passe nunca é persistida.
  async createAccount(data:AccountData):Promise<AuthResult>{localStore.createAccount({name:data.name,email:data.email,phone:data.phone,institutionId:data.institutionId,institutionName:data.institutionName,course:data.course,campus:data.campus});return {ok:true}},
  async verifyCode(_code:string):Promise<AuthResult>{return {ok:true}},
  async resendCode(_email:string):Promise<AuthResult>{return {ok:true}},
  async savePassword(_password:string):Promise<AuthResult>{return {ok:true}},
  async sendRecoveryCode(_email:string):Promise<AuthResult>{return {ok:true}},
};
