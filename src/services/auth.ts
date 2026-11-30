export type AuthResult={ok:boolean;message?:string};
// Camada simulada para desenvolvimento. Substituir por API; nenhum segredo é guardado aqui.
export const authService={
  async signIn(_identifier:string,_password:string):Promise<AuthResult>{await wait();return {ok:true}},
  async createAccount(_data:{name:string;email:string;phone:string;password:string}):Promise<AuthResult>{await wait();return {ok:true}},
  async verifyCode(code:string):Promise<AuthResult>{await wait();return code.length===6?{ok:true}:{ok:false,message:'Introduza os seis dígitos enviados.'}},
  async resendCode(_email:string):Promise<AuthResult>{await wait();return {ok:true}},
  async savePassword(_password:string):Promise<AuthResult>{await wait();return {ok:true}},
  async sendRecoveryCode(_email:string):Promise<AuthResult>{await wait();return {ok:true}},
};
function wait(){return new Promise<void>(resolve=>setTimeout(resolve,650));}
