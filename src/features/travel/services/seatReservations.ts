import type { VehicleLayout } from './vehicleLayouts';

type Hold={owner:string;expiresAt:number};
type State={holds:Map<string,Hold>;reserved:Set<string>};
const trips=new Map<string,State>();
const HOLD_MS=5*60*1000;
function getTrip(id:string){let state=trips.get(id);if(!state){state={holds:new Map(),reserved:new Set()};trips.set(id,state)}return state}
function prune(state:State){const now=Date.now();for(const [seat,hold] of state.holds)if(hold.expiresAt<=now)state.holds.delete(seat)}
export type SeatStatus='available'|'occupied'|'blocked'|'locked'|'reserved';

// Bloqueios em memória para demonstrar concorrência dentro desta execução.
// A versão de produção precisa de implementar estes mesmos contratos no servidor.
export const seatReservationService={
  getStatuses:(tripId:string,layout:VehicleLayout,owner:string):Record<string,SeatStatus>=>{
    const state=getTrip(tripId);prune(state);const result:Record<string,SeatStatus>={};
    for(const row of layout.rows)for(const seat of [...row.left,...row.right]){const code=String(seat).padStart(2,'0');const hold=state.holds.get(code);result[code]=layout.occupiedSeats.includes(code)?'occupied':layout.blockedSeats.includes(code)?'blocked':state.reserved.has(code)?'reserved':hold&&hold.owner!==owner?'locked':'available'}
    return result;
  },
  syncHolds:(tripId:string,layout:VehicleLayout,owner:string,seats:string[])=>{
    const state=getTrip(tripId);prune(state);const wanted=new Set(seats);
    for(const seat of wanted){const hold=state.holds.get(seat);if(layout.occupiedSeats.includes(seat)||layout.blockedSeats.includes(seat)||state.reserved.has(seat)||(hold&&hold.owner!==owner))return false}
    for(const [seat,hold] of state.holds)if(hold.owner===owner&&!wanted.has(seat))state.holds.delete(seat);
    for(const seat of wanted)state.holds.set(seat,{owner,expiresAt:Date.now()+HOLD_MS});return true;
  },
  commitHolds:(tripId:string,layout:VehicleLayout,owner:string,seats:string[])=>{
    const state=getTrip(tripId);prune(state);
    const valid=seats.length>0&&seats.every(seat=>state.holds.get(seat)?.owner===owner&&!layout.occupiedSeats.includes(seat)&&!layout.blockedSeats.includes(seat)&&!state.reserved.has(seat));
    if(!valid)return false;for(const seat of seats){state.holds.delete(seat);state.reserved.add(seat)}return true;
  },
  releaseHolds:(tripId:string,owner:string)=>{const state=getTrip(tripId);for(const [seat,hold] of state.holds)if(hold.owner===owner)state.holds.delete(seat)},
  releaseCommitted:(tripId:string,seats:string[])=>{const state=getTrip(tripId);for(const seat of seats)state.reserved.delete(seat)},
};
