export type AcademicProfile = { institutionId: string; institutionName: string; course: string; campus: string };
import { localStore } from './localStore';

// Armazenamento em memória para a sessão de demonstração. Substituir por API
// e armazenamento seguro quando a autenticação estiver disponível.
let academicProfile: AcademicProfile = { institutionId: '', institutionName: '', course: '', campus: '' };
export const profileService = {
  getAcademicProfile: () => { const account=localStore.getAccount();return account?{institutionId:account.institutionId,institutionName:account.institutionName,course:account.course,campus:account.campus}:{...academicProfile}; },
  saveAcademicProfile: (value: AcademicProfile) => { academicProfile = { ...value };localStore.updateAcademicProfile(value);return { ...academicProfile }; },
};
