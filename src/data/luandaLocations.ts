export const luandaLocations = ['Talatona','Kilamba','Benfica','Maianga','Ingombota','Rangel','Viana','Cazenga','Camama','Patriota','Morro Bento','Samba'] as const;

export function isLuandaLocation(value: string): boolean {
  const normalized=value.trim().toLocaleLowerCase('pt-AO');
  return luandaLocations.some(location=>location.toLocaleLowerCase('pt-AO')===normalized);
}
