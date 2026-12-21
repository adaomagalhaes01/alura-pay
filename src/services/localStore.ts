import type { AcademicProfile } from './profile';

export type LocalAccount = { id:string;fullName:string;email:string;phone:string;institutionId:string;institutionName:string;course:string;campus:string;createdAt:string };
export type DemoMovement = { id:string;title:string;route:string;date:string;time:string;amount:string;type:'Pagamento'|'Carregamento'|'Reembolso';status:string };
export type DemoReservation = { id:string;idempotencyKey:string;tripId:string;providerName:string;origin:string;destination:string;date:string;departure:string;arrival:string|null;seats:string[];passengerName:string;amount:number;status:'confirmed_demo';ticketCode:string;createdAt:string };
type LocalState = { account:LocalAccount|null;movements:DemoMovement[];balance:number|null;reservations:DemoReservation[] };
const KEY='alura.demo.local.v1';let memoryValue='';
const getStorage=()=>{try{return (globalThis as typeof globalThis&{localStorage?:Storage}).localStorage}catch{return undefined}};
function read():LocalState{
  try{const raw=getStorage()?.getItem(KEY)??memoryValue;if(raw){const p=JSON.parse(raw) as Partial<LocalState>;return {account:p.account??null,movements:Array.isArray(p.movements)?p.movements:[],balance:typeof p.balance==='number'?p.balance:(p.account?125000:null),reservations:Array.isArray(p.reservations)?p.reservations:[]}}}catch{}
  return {account:null,movements:[],balance:null,reservations:[]};
}
function write(value:LocalState){const raw=JSON.stringify(value);memoryValue=raw;try{getStorage()?.setItem(KEY,raw)}catch{}}
const demoMovements:DemoMovement[]=[
  {id:'demo-load',title:'Carregamento demonstrativo',route:'Carteira ALURA',date:'Hoje',time:'08:15',amount:'+ 10.000 Kz',type:'Carregamento',status:'Exemplo · não efectuado'},
  {id:'demo-trip',title:'Pagamento de viagem demonstrativo',route:'Talatona → Maianga',date:'Ontem',time:'17:45',amount:'− 2.500 Kz',type:'Pagamento',status:'Exemplo · não efectuado'},
  {id:'demo-refund',title:'Reembolso demonstrativo',route:'Viagem de teste',date:'22 Nov',time:'12:10',amount:'+ 2.500 Kz',type:'Reembolso',status:'Exemplo · não efectuado'},
];
export const localStore={
  getAccount:()=>read().account,
  createAccount:(data:{name:string;email:string;phone:string;institutionId?:string;institutionName?:string;course?:string;campus?:string})=>{
    const account:LocalAccount={id:`local-${Date.now()}`,fullName:data.name.trim(),email:data.email.trim(),phone:data.phone.trim(),institutionId:data.institutionId??'',institutionName:data.institutionName??'',course:data.course?.trim()??'',campus:data.campus?.trim()??'',createdAt:new Date().toISOString()};
    write({account,movements:demoMovements,balance:125000,reservations:[]});return account;
  },
  updateAcademicProfile:(academic:AcademicProfile)=>{const state=read();if(!state.account)return null;const account={...state.account,...academic};write({...state,account});return account},
  getMovements:()=>read().account?read().movements:[],
  getDemoBalance:()=>read().balance,
  getReservations:()=>read().reservations,
  completeDemoReservation:(input:Omit<DemoReservation,'id'|'createdAt'|'status'|'ticketCode'|'passengerName'>):{ok:boolean;message?:string;reservation?:DemoReservation;balance?:number}=>{
    const state=read();const prior=state.reservations.find(item=>item.idempotencyKey===input.idempotencyKey);if(prior)return {ok:true,reservation:prior,balance:state.balance??0};
    if(!state.account)return {ok:false,message:'Cria uma conta de demonstração antes de reservar.'};
    const balance=state.balance??0;if(balance<input.amount)return {ok:false,message:'Saldo insuficiente.'};
    const now=new Date();const id=`ALR-${now.getTime().toString(36).toUpperCase()}`;const reservation:DemoReservation={...input,id,status:'confirmed_demo',ticketCode:`DEMO-${now.getTime().toString(36).toUpperCase()}`,passengerName:state.account.fullName||'Passageiro',createdAt:now.toISOString()};
    const movement:DemoMovement={id:`movement-${id}`,title:'Pagamento de passagem demonstrativo',route:`${input.origin} → ${input.destination} · lugar ${input.seats.join(', ')}`,date:'Hoje',time:now.toLocaleTimeString('pt-AO',{hour:'2-digit',minute:'2-digit'}),amount:`− ${input.amount.toLocaleString('pt-AO')} Kz`,type:'Pagamento',status:'Simulação · sem cobrança real'};
    const nextBalance=balance-input.amount;write({...state,balance:nextBalance,movements:[movement,...state.movements],reservations:[reservation,...state.reservations]});return {ok:true,reservation,balance:nextBalance};
  },
  clear:()=>write({account:null,movements:[],balance:null,reservations:[]}),
};
