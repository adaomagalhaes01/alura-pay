export type FavoriteRoute={id:string;origin:string;destination:string;name:string;isDefault:boolean};
let routes:FavoriteRoute[]=[];
export const favoriteRouteService={
  list:()=>routes.map(route=>({...route})),
  save:(origin:string,destination:string,name=`${origin} → ${destination}`)=>{
    const existing=routes.find(route=>route.origin===origin&&route.destination===destination);
    if(existing)return {...existing};
    const route:FavoriteRoute={id:`route-${Date.now()}`,origin,destination,name,isDefault:routes.length===0};
    routes=[...routes,route];return {...route};
  },
  remove:(id:string)=>{routes=routes.filter(route=>route.id!==id)},
  setDefault:(id:string)=>{routes=routes.map(route=>({...route,isDefault:route.id===id}))},
};
