export type TripSearch={origin:string;destination:string;date:string;passengers:number};
export type TransportTrip={id:string;providerId:string;providerName:string;origin:string;destination:string;date:string;departure:string;arrival:string|null;duration:string|null;pricePerPassenger:number;availableSeats:number|null;demo:true};
export interface TransportProvider {id:string;name:string;searchTrips(search:TripSearch):Promise<TransportTrip[]>}
export type Passenger={name:string;document:string};
export type ReservationDraft={trip:TransportTrip;passengers:Passenger[];paymentMethod:'Carteira ALURA Pay'|'Multicaixa Express'|'Transferência bancária'};
