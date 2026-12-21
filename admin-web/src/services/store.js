const KEY = 'alura-admin-data-v1';
const uid = () => 'id-' + Math.random().toString(36).slice(2, 10);
const today = () => new Date().toISOString().slice(0, 10);
const seed = {
  users: [
    { id: uid(), name: 'Ana Manuel', email: 'ana@alura.ao', phone: '923000001', status: 'Ativo', plan: 'Premium', createdAt: '2026-01-10', activities: ['Login em 2026-03-01', 'Atualizou perfil'] },
    { id: uid(), name: 'Paulo Jorge', email: 'paulo@alura.ao', phone: '923000002', status: 'Ativo', plan: 'Básico', createdAt: '2026-01-15', activities: ['Login em 2026-03-02'] },
    { id: uid(), name: 'Elsa Domingos', email: 'elsa@alura.ao', phone: '923000003', status: 'Pendente', plan: 'Premium', createdAt: '2026-02-01', activities: ['Conta criada'] },
    { id: uid(), name: 'Mateus Pedro', email: 'mateus@alura.ao', phone: '923000004', status: 'Bloqueado', plan: 'Empresarial', createdAt: '2026-02-10', activities: ['Bloqueado por admin'] },
    { id: uid(), name: 'Carla Silva', email: 'carla@alura.ao', phone: '923000005', status: 'Ativo', plan: 'Básico', createdAt: '2026-02-20', activities: ['Assinatura renovada'] },
  ],
  plans: [
    { id: uid(), name: 'Básico', description: 'Plano inicial para estudantes', price: 5000, duration: 'Mensal', benefits: 'Suporte básico, 1 consultoria/mês', active: true },
    { id: uid(), name: 'Premium', description: 'Plano completo com benefícios', price: 12000, duration: 'Mensal', benefits: 'Suporte prioritário, 4 consultorias/mês, relatórios', active: true },
    { id: uid(), name: 'Empresarial', description: 'Para instituições e equipas', price: 35000, duration: 'Trimestral', benefits: 'Consultorias ilimitadas, gestor dedicado', active: true },
  ],
  subscriptions: [
    { id: uid(), client: 'Ana Manuel', plan: 'Premium', start: '2026-03-01', end: '2026-03-31', status: 'Ativa' },
    { id: uid(), client: 'Paulo Jorge', plan: 'Básico', start: '2026-03-01', end: '2026-03-31', status: 'Ativa' },
    { id: uid(), client: 'Elsa Domingos', plan: 'Premium', start: '2026-02-01', end: '2026-02-28', status: 'Expirada' },
    { id: uid(), client: 'Mateus Pedro', plan: 'Empresarial', start: '2026-01-01', end: '2026-03-31', status: 'Pendente' },
    { id: uid(), client: 'Carla Silva', plan: 'Básico', start: '2026-02-01', end: '2026-02-28', status: 'Cancelada' },
  ],
  consultants: [
    { id: uid(), name: 'Dr. João Lima', specialty: 'Finanças', email: 'joao@alura.ao' },
    { id: uid(), name: 'Dra. Maria Costa', specialty: 'Mobilidade', email: 'maria@alura.ao' },
  ],
  consultancies: [
    { id: uid(), client: 'Ana Manuel', consultant: 'Dr. João Lima', service: 'Planeamento financeiro', date: '2026-03-05', status: 'Concluída', notes: 'Sessão inicial concluída.' },
    { id: uid(), client: 'Paulo Jorge', consultant: 'Dra. Maria Costa', service: 'Consultoria mobilidade', date: '2026-03-10', status: 'Agendada', notes: '' },
    { id: uid(), client: 'Elsa Domingos', consultant: 'Dr. João Lima', service: 'Gestão de plano', date: '2026-03-12', status: 'Pendente', notes: '' },
  ],
  bookings: [
    { id: uid(), code: 'ALU-1042', passenger: 'Ana Manuel', origin: 'Universidade', destination: 'Maianga', date: '2026-03-05', time: '07:30', seat: 'A12', ticket: 'Estudante', price: 300, status: 'Confirmada', payment: 'Pago' },
    { id: uid(), code: 'ALU-1043', passenger: 'Paulo Jorge', origin: 'Kinaxixe', destination: 'Universidade', date: '2026-03-05', time: '08:15', seat: 'B04', ticket: 'Normal', price: 500, status: 'Pendente', payment: 'Pendente' },
    { id: uid(), code: 'ALU-1044', passenger: 'Carla Silva', origin: 'Maianga', destination: 'Alvalade', date: '2026-03-06', time: '12:40', seat: 'C21', ticket: 'Estudante', price: 300, status: 'Confirmada', payment: 'Pago' },
    { id: uid(), code: 'ALU-1045', passenger: 'Elsa Domingos', origin: 'Universidade', destination: 'Sambizanga', date: '2026-03-07', time: '16:10', seat: 'D08', ticket: 'Normal', price: 500, status: 'Concluída', payment: 'Pago' },
    { id: uid(), code: 'ALU-1046', passenger: 'Mateus Pedro', origin: 'Rangel', destination: 'Universidade', date: '2026-03-08', time: '06:50', seat: 'A03', ticket: 'Promocional', price: 200, status: 'Cancelada', payment: 'Reembolsado' },
    { id: uid(), code: 'ALU-1047', passenger: 'Carla Silva', origin: 'Universidade', destination: 'Kinaxixe', date: '2026-03-09', time: '18:00', seat: 'B17', ticket: 'Estudante', price: 300, status: 'Confirmada', payment: 'Pago' },
  ],
};

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const data = JSON.parse(raw);
      let changed = false;
      Object.keys(seed).forEach(key => {
        if (!Array.isArray(data[key])) { data[key] = seed[key]; changed = true; }
      });
      if (changed) save(data);
      return data;
    }
  } catch {}
  save(seed);
  return seed;
}
function save(data) { localStorage.setItem(KEY, JSON.stringify(data)); }
export function getData() { return load(); }
export function setData(next) { save(next); return next; }
export function updateCollection(name, updater) {
  const data = load();
  data[name] = updater(data[name]);
  save(data);
  return data[name];
}
export function resetData() { save(seed); return seed; }
export function fmtKz(v) { return Number(v || 0).toLocaleString('pt-AO') + ' Kz'; }
