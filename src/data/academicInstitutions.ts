export type InstitutionType = 'Universidade pública' | 'Universidade privada' | 'Instituto superior';
export type AcademicInstitution = { id: string; name: string; acronym?: string; type: InstitutionType; province: 'Luanda'; campuses: string[] };

// Catálogo editável. As unidades seguem os dados iniciais fornecidos para Luanda;
// não são usados endereços ou coordenadas sem validação institucional.
export const academicInstitutions: AcademicInstitution[] = [
  { id: 'uan', name: 'Universidade Agostinho Neto', acronym: 'UAN', type: 'Universidade pública', province: 'Luanda', campuses: [] },
  { id: 'unilu', name: 'Universidade de Luanda', acronym: 'UniLu', type: 'Universidade pública', province: 'Luanda', campuses: [] },
  { id: 'ucan', name: 'Universidade Católica de Angola', acronym: 'UCAN', type: 'Universidade privada', province: 'Luanda', campuses: [] },
  { id: 'uor', name: 'Universidade Óscar Ribas', acronym: 'UOR', type: 'Universidade privada', province: 'Luanda', campuses: ['Campus da Universidade Óscar Ribas'] },
  { id: 'upra', name: 'Universidade Privada de Angola', acronym: 'UPRA', type: 'Universidade privada', province: 'Luanda', campuses: [] },
  { id: 'cis', name: 'Universidade CIS', acronym: 'CIS', type: 'Universidade privada', province: 'Luanda', campuses: [] },
  { id: 'jean-piaget', name: 'Universidade Jean Piaget de Angola', acronym: 'UniPiaget', type: 'Universidade privada', province: 'Luanda', campuses: [] },
  { id: 'independente', name: 'Universidade Independente de Angola', acronym: 'UnIA', type: 'Universidade privada', province: 'Luanda', campuses: [] },
  { id: 'gregorio-semedo', name: 'Universidade Gregório Semedo', acronym: 'UGS', type: 'Universidade privada', province: 'Luanda', campuses: [] },
  { id: 'belas', name: 'Universidade de Belas', acronym: 'UNIBELAS', type: 'Universidade privada', province: 'Luanda', campuses: [] },
  { id: 'lusiada', name: 'Universidade Lusíada de Angola', acronym: 'ULA', type: 'Universidade privada', province: 'Luanda', campuses: [] },
  { id: 'metodista', name: 'Universidade Metodista de Angola', acronym: 'UMA', type: 'Universidade privada', province: 'Luanda', campuses: [] },
  { id: 'uta', name: 'Universidade Técnica de Angola', acronym: 'UTANGA', type: 'Universidade privada', province: 'Luanda', campuses: [] },
  { id: 'isptec', name: 'Instituto Superior Politécnico de Tecnologias e Ciências', acronym: 'ISPTEC', type: 'Instituto superior', province: 'Luanda', campuses: [] },
  { id: 'isced-luanda', name: 'ISCED-Luanda', acronym: 'ISCED', type: 'Instituto superior', province: 'Luanda', campuses: [] },
  { id: 'outra', name: 'Outra instituição', type: 'Instituto superior', province: 'Luanda', campuses: [] },
];

export const exampleCourses = ['Engenharia Informática', 'Engenharia Civil', 'Direito', 'Gestão de Empresas', 'Economia', 'Contabilidade', 'Medicina', 'Enfermagem', 'Arquitectura', 'Psicologia', 'Comunicação Social', 'Relações Internacionais'];
