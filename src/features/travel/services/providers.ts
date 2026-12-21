import type { TransportProvider, TransportTrip, TripSearch } from './types';
import { isLuandaLocation } from '../../../data/luandaLocations';

// Dados de interface, não representam horários, rotas, preços ou disponibilidade confirmados.
export const rosalinaExpress:TransportProvider={
  id:'rosalina-express',name:'Rosalina Express',
  async searchTrips(search:TripSearch):Promise<TransportTrip[]>{
    return [{id:'demo-rosalina-001',providerId:this.id,providerName:this.name,origin:search.origin,destination:search.destination,date:search.date,departure:'08:00 (demonstração)',arrival:null,duration:null,pricePerPassenger:15000,availableSeats:null,demo:true}];
  },
};

// Registo extensível para integrar outras transportadoras através das suas APIs oficiais.
export const transportProviders:TransportProvider[]=[rosalinaExpress];
export async function searchTransportTrips(search:TripSearch){
  if(!isLuandaLocation(search.origin)||!isLuandaLocation(search.destination)||search.origin.trim().toLocaleLowerCase('pt-AO')===search.destination.trim().toLocaleLowerCase('pt-AO')) return [];
  return (await Promise.all(transportProviders.map(provider=>provider.searchTrips(search)))).flat();
}
