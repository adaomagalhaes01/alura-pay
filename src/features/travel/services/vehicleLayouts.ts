export type VehicleRow={left:number[];right:number[]};
export type VehicleLayout={id:string;label:string;rows:VehicleRow[];occupiedSeats:string[];blockedSeats:string[]};

export const vehicleLayouts:Record<string,VehicleLayout>={
  'rosalina-express':{id:'rosalina-15',label:'Autocarro urbano · 15 lugares',rows:[{left:[1],right:[2,3]},{left:[4],right:[5,6]},{left:[7],right:[8,9]},{left:[10],right:[11,12]},{left:[13],right:[14,15]}],occupiedSeats:['03','08','14'],blockedSeats:['06']},
  default:{id:'standard-20',label:'Autocarro standard · 20 lugares',rows:Array.from({length:5},(_,i)=>({left:[i*4+1,i*4+2],right:[i*4+3,i*4+4]})),occupiedSeats:['04','11','17'],blockedSeats:['08']},
};
export const getVehicleLayout=(providerId:string)=>vehicleLayouts[providerId]??vehicleLayouts.default;
export const seatCode=(number:number)=>String(number).padStart(2,'0');
