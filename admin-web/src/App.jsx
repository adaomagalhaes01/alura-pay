import React, { useEffect, useMemo, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Activity, ArrowDownLeft, Ban, Bell, Briefcase, CalendarDays, Check, CheckCircle, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Clock3, CreditCard, Eye, FileText, GraduationCap, LayoutDashboard, LogOut, Menu, Moon, Package, PanelLeft, Pencil, RefreshCw, Search, Settings, ShieldCheck, Sun, Ticket, Trash2, UserCircle, Users, Wallet, X } from 'lucide-react';
import { logoutAdmin } from './services/api.js';
import { getData, updateCollection, fmtKz } from './services/store.js';

const nav = [
  { label: 'Visão geral', path: '/admin', icon: LayoutDashboard },
  { label: 'Utilizadores', path: '/admin/users', icon: Users },
  { label: 'Planos', path: '/admin/plans', icon: Package },
  { label: 'Assinaturas', path: '/admin/subscriptions', icon: CreditCard },
  { label: 'Consultorias', path: '/admin/consultancies', icon: Briefcase },
  { label: 'Relatórios', path: '/admin/reports', icon: FileText },
  { label: 'Instituições', path: '/admin/institutions', icon: GraduationCap },
  { label: 'Financeiro', path: '/admin/finance', icon: Wallet },
  { label: 'Operações', path: '/admin/operations', icon: BusIcon },
  { label: 'Reservas e bilhetes', path: '/admin/bookings', icon: Ticket },
  { label: 'Alertas', path: '/admin/alerts', icon: Bell },
  { label: 'Suporte e FAQ', path: '/admin/support', icon: CircleHelp },
];
function BusIcon(props){return <svg {...props} width={props.size||24} height={props.size||24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 6v6"/><path d="M16 6v6"/><path d="M2 12h20"/><path d="M7 18h.01"/><path d="M17 18h.01"/><path d="M6 18H4a2 2 0 0 1-2-2V6a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2h-2"/><path d="M6 18v2"/><path d="M18 18v2"/></svg>}
const uid = () => 'id-' + Math.random().toString(36).slice(2, 10);

function App() {
  const [auth, setAuth] = useState(sessionStorage.getItem('alura-admin') === 'true');
  const [role, setRole] = useState('admin');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('alura-theme') || 'light');
  const navigate = useNavigate();
  const location = useLocation();
  const active = nav.find(n => n.path === location.pathname) || { label: 'Meu perfil' };
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('alura-theme', theme); }, [theme]);
  useEffect(() => { setProfileOpen(false); setMobileMenu(false); }, [location.pathname]);
  const login = (e) => { e.preventDefault(); sessionStorage.setItem('alura-admin','true'); sessionStorage.setItem('alura-role','admin'); setRole('admin'); setAuth(true); navigate('/admin'); };
  const logout = async () => { try { await logoutAdmin(); } finally { setAuth(false); setProfileOpen(false); navigate('/login'); } };
  if (!auth && location.pathname !== '/login') return <Navigate to="/login" replace />;
  if (auth && location.pathname === '/login') return <Navigate to="/admin" replace />;
  if (location.pathname === '/login') return <Login onLogin={login} theme={theme} setTheme={setTheme}/>;
  return <div className={`app-shell ${sidebarOpen ? '' : 'sidebar-collapsed'}`}>
    <aside className={`sidebar ${mobileMenu ? 'open' : ''} ${sidebarOpen ? '' : 'collapsed'}`}>
      <div className="brand"><span className="brand-mark"><BusIcon size={20}/></span><span className="brand-text">ALURA<span className="brand-pay">pay</span><small>ADMINISTRAÇÃO</small></span><button className="close-menu" onClick={()=>setMobileMenu(false)} aria-label="Fechar menu"><X/></button></div>
      <div className="workspace-label">ESPAÇO DE TRABALHO</div>
      <nav>{nav.map(({label,path,icon:Icon})=><button key={path} className={`nav-item ${active.path===path?'selected':''}`} title={label} onClick={()=>{navigate(path);setMobileMenu(false)}}><Icon size={20}/><span className="nav-label">{label}</span>{path==='/admin/alerts'&&<i className="nav-count">3</i>}</button>)}</nav>
    </aside>
    {mobileMenu&&<div className="scrim" onClick={()=>setMobileMenu(false)}/>}
    <main className="main-area"><header className="topbar"><div className="topbar-left"><button className="icon-btn" onClick={()=>{ if(window.innerWidth<=850) setMobileMenu(v=>!v); else setSidebarOpen(v=>!v); }} aria-label="Alternar menu"><PanelLeft size={20}/></button><div className="crumb"><span>ALURA Pay</span><ChevronRight size={14}/><b>{active.label}</b></div></div><div className="top-actions"><label className="global-search"><Search size={16}/><input placeholder="Pesquisar"/></label><button className="icon-btn theme-btn" aria-label="Alternar tema" onClick={()=>setTheme(t=>t==='dark'?'light':'dark')}>{theme==='dark'?<Sun size={19}/>:<Moon size={19}/>}</button><button className="icon-btn" aria-label="Notificações"><Bell size={19}/><i/></button><span className="divider"/><div className="profile-wrap"><button className="profile-trigger" onClick={()=>setProfileOpen(v=>!v)}><span className="avatar">AM</span><span className="profile-name">Admin<small>Administrador</small></span><ChevronDown size={15}/></button>{profileOpen && <><div className="dropdown-scrim" onClick={()=>setProfileOpen(false)}/><div className="profile-dropdown"><button onClick={()=>{setProfileOpen(false); navigate('/admin/profile');}}><UserCircle size={18}/>Meu perfil</button><button onClick={logout}><LogOut size={18}/>Terminar sessão</button></div></>}</div></div></header>
      <Routes>
        <Route path="/admin" element={<Dashboard/>}/>
        <Route path="/admin/profile" element={<ProfilePage/>}/>
        <Route path="/admin/users" element={<UsersPage/>}/>
        <Route path="/admin/plans" element={<PlansPage/>}/>
        <Route path="/admin/subscriptions" element={<SubscriptionsPage/>}/>
        <Route path="/admin/consultancies" element={<ConsultanciesPage/>}/>
        <Route path="/admin/reports" element={<ReportsPage/>}/>
        {nav.filter(n=>!['/admin','/admin/users','/admin/plans','/admin/subscriptions','/admin/consultancies','/admin/reports'].includes(n.path)).map((item,i)=><Route key={item.path} path={item.path} element={<ModulePage title={item.label} index={i}/>}/>)}
      </Routes>
    </main>
  </div>;
}

function Login({onLogin, theme, setTheme}) {
  const [mode, setMode] = useState('login');
  const isRegister = mode === 'register';
  return <main className="login-page">
    <button className="login-theme-toggle" type="button" aria-label="Alternar tema" onClick={()=>setTheme(t=>t==='dark'?'light':'dark')}>{theme==='dark'?<Sun size={20}/>:<Moon size={20}/>}</button>
    <div className={`login-shell ${isRegister ? 'register-mode' : ''}`}>
    <section className="login-visual">
      <img className={`login-photo ${isRegister ? '' : 'active'}`} src="/login.jpg" alt="Mobilidade urbana"/>
      <img className={`login-photo ${isRegister ? 'active' : ''}`} src="/cria-conta.jpg" alt="Criar conta"/>
      <div className="login-visual-overlay"/>
      <div className="login-visual-content"><img className="login-logo" src="/logo-alura.png" alt="ALURA Pay"/><div className="visual-copy">{isRegister ? <><h1>Cria a tua conta</h1><p>Regista-te para começar a gerir a mobilidade universitária em Luanda.</p></> : <><h1>A tua mobilidade,<br/>num só pagamento.</h1><p>Gestão da mobilidade universitária em Luanda.</p></>}</div></div>
    </section>
    <section className="login-form-side"><div className="form-content">
      <img className="form-logo" src="/logo-alura.png" alt="ALURA Pay"/>
      <div className={`form-panel ${isRegister ? '' : 'active'}`}>
        <h2>Bem-vindo</h2><p>Inicia sessão no painel ALURA Pay.</p>
        <form onSubmit={onLogin}>
          <label htmlFor="email">Email</label><input id="email" name="email" type="email" placeholder="nome@alura.ao" required/>
          <label htmlFor="password">Palavra-passe</label><input id="password" name="password" type="password" placeholder="Palavra-passe" required/>
          <button className="primary-btn" type="submit">Entrar <ChevronRight size={20}/></button>
        </form>
        <button className="switch-btn" type="button" onClick={()=>setMode('register')}>Criar conta</button>
      </div>
      <div className={`form-panel ${isRegister ? 'active' : ''}`}>
        <h2>Criar conta</h2><p>Regista-te no painel ALURA Pay.</p>
        <form onSubmit={onLogin}>
          <label htmlFor="name">Nome</label><input id="name" name="name" type="text" placeholder="Nome completo" required={isRegister}/>
          <label htmlFor="reg-email">Email</label><input id="reg-email" name="email" type="email" placeholder="nome@alura.ao" required={isRegister}/>
          <label htmlFor="reg-password">Palavra-passe</label><input id="reg-password" name="password" type="password" placeholder="Palavra-passe" required={isRegister}/>
          <button className="primary-btn" type="submit">Criar conta <ChevronRight size={20}/></button>
        </form>
        <button className="switch-btn" type="button" onClick={()=>setMode('login')}>Já tenho conta</button>
      </div>
    </div></section>
  </div></main>;
}

function useStore(collection) {
  const [items, setItems] = useState(() => getData()[collection] || []);
  const refresh = () => setItems(getData()[collection] || []);
  const save = (updater) => { const next = updateCollection(collection, updater); setItems(next); };
  return [items, save, refresh];
}
function usePaged(items, pageSize=6) {
  const [page, setPage] = useState(1);
  const pages = Math.max(1, Math.ceil(items.length / pageSize));
  const safePage = Math.min(page, pages);
  const slice = items.slice((safePage-1)*pageSize, safePage*pageSize);
  useEffect(()=>{ if (page>pages) setPage(pages); },[page,pages]);
  return { page: safePage, setPage, pages, slice, total: items.length };
}
function Modal({title,onClose,children}) {
  return <div className="modal-backdrop" onClick={onClose}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><h3>{title}</h3><button className="icon-btn" onClick={onClose} aria-label="Fechar"><X size={18}/></button></div>{children}</div></div>;
}
function Confirm({message,onCancel,onConfirm}) {
  return <Modal title="Confirmar ação" onClose={onCancel}><p className="confirm-text">{message}</p><div className="modal-actions"><button className="btn ghost" onClick={onCancel}>Cancelar</button><button className="btn danger" onClick={onConfirm}>Confirmar</button></div></Modal>;
}
function Field({label,children}){return <label className="field"><span>{label}</span>{children}</label>}
function StatusBadge({value}){const v=(value||'').toLowerCase(); const cls=v.includes('ativ')||v.includes('concl')?'confirmed':v.includes('pend')||v.includes('agend')?'pending':v.includes('expir')||v.includes('bloq')||v.includes('cancel')?'danger':'pending'; return <span className={`status ${cls}`}>{value}</span>}

function UsersPage() {
  const [items, save] = useStore('users');
  const [q, setQ] = useState(''); const [status, setStatus] = useState('Todos');
  const [modal, setModal] = useState(null); const [confirm, setConfirm] = useState(null); const [toast, setToast] = useState('');
  const filtered = useMemo(()=>items.filter(u => (`${u.name} ${u.email} ${u.phone}`).toLowerCase().includes(q.toLowerCase()) && (status==='Todos'||u.status===status)), [items,q,status]);
  const pg = usePaged(filtered);
  const showToast = (m)=>{setToast(m); setTimeout(()=>setToast(''),2200)};
  const upsert = (e) => { e.preventDefault(); const f = new FormData(e.target); const data = { name:f.get('name'), email:f.get('email'), phone:f.get('phone'), status:f.get('status'), plan:f.get('plan') };
    if (modal.mode==='edit') save(list=>list.map(u=>u.id===modal.item.id?{...u,...data,activities:[...u.activities,`Editado em ${new Date().toLocaleDateString('pt-AO')}`]}:u));
    else save(list=>[{id:uid(),...data,createdAt:new Date().toISOString().slice(0,10),activities:['Conta criada']},...list]);
    setModal(null); showToast('Utilizador guardado.');
  };
  const setStatusAction = (u, next) => setConfirm({message:`Alterar estado de ${u.name} para "${next}"?`, onConfirm:()=>{ save(list=>list.map(x=>x.id===u.id?{...x,status:next,activities:[...x.activities,`Estado: ${next}`]}:x)); setConfirm(null); showToast('Estado atualizado.'); }});
  return <PageShell title="Utilizadores" action={<button className="primary-btn compact" onClick={()=>setModal({mode:'create'})}>Adicionar utilizador</button>}>
    <Toolbar q={q} setQ={setQ} placeholder="Pesquisar por nome, telefone ou e-mail"><select className="filter-select" value={status} onChange={e=>{setStatus(e.target.value)}}><option>Todos</option><option>Ativo</option><option>Pendente</option><option>Bloqueado</option></select></Toolbar>
    <Table head={['UTILIZADOR','CONTACTO','PLANO','ESTADO','AÇÕES']} rows={pg.slice.map(u=><tr key={u.id}><td className="user-cell"><span className="table-avatar">{u.name.split(' ').map(s=>s[0]).slice(0,2).join('')}</span><b>{u.name}</b></td><td><div>{u.email}</div><small className="muted">{u.phone}</small></td><td>{u.plan}</td><td><StatusBadge value={u.status}/></td><td className="actions"><IconBtn title="Ver" onClick={()=>setModal({mode:'view',item:u})}><Eye size={18}/></IconBtn><IconBtn title="Editar" onClick={()=>setModal({mode:'edit',item:u})}><Pencil size={18}/></IconBtn><IconBtn title={u.status==='Ativo'?'Bloquear':'Ativar'} onClick={()=>setStatusAction(u,u.status==='Ativo'?'Bloqueado':'Ativo')}>{u.status==='Ativo'?<Ban size={18}/>:<CheckCircle size={18}/>}</IconBtn></td></tr>)}/>
    <Pagination pg={pg}/>
    {modal && modal.mode==='view' && <Modal title="Detalhes do utilizador" onClose={()=>setModal(null)}><div className="detail-grid"><div><b>Nome</b><span>{modal.item.name}</span></div><div><b>Email</b><span>{modal.item.email}</span></div><div><b>Telefone</b><span>{modal.item.phone}</span></div><div><b>Plano</b><span>{modal.item.plan}</span></div><div><b>Estado</b><StatusBadge value={modal.item.status}/></div></div><h4 className="subhead">Histórico de atividades</h4><ul className="simple-list">{modal.item.activities.map((a,i)=><li key={i}>{a}</li>)}</ul></Modal>}
    {modal && (modal.mode==='edit'||modal.mode==='create') && <Modal title={modal.mode==='edit'?'Editar utilizador':'Adicionar utilizador'} onClose={()=>setModal(null)}><form className="form-grid" onSubmit={upsert}><Field label="Nome"><input name="name" defaultValue={modal.item?.name||''} required/></Field><Field label="Email"><input name="email" type="email" defaultValue={modal.item?.email||''} required/></Field><Field label="Telefone"><input name="phone" defaultValue={modal.item?.phone||''} required/></Field><Field label="Plano"><select name="plan" defaultValue={modal.item?.plan||'Básico'}>{getData().plans.map(p=><option key={p.id}>{p.name}</option>)}</select></Field><Field label="Estado"><select name="status" defaultValue={modal.item?.status||'Ativo'}><option>Ativo</option><option>Pendente</option><option>Bloqueado</option></select></Field><div className="modal-actions full"><button type="button" className="btn ghost" onClick={()=>setModal(null)}>Cancelar</button><button className="btn primary" type="submit">Guardar</button></div></form></Modal>}
    {confirm && <Confirm message={confirm.message} onCancel={()=>setConfirm(null)} onConfirm={confirm.onConfirm}/>}
    {toast && <div className="toast">{toast}</div>}
  </PageShell>;
}

function PlansPage() {
  const [items, save] = useStore('plans');
  const [subs] = useStore('subscriptions');
  const [q,setQ]=useState(''); const [modal,setModal]=useState(null); const [confirm,setConfirm]=useState(null); const [toast,setToast]=useState('');
  const filtered = items.filter(p=>`${p.name} ${p.description}`.toLowerCase().includes(q.toLowerCase()));
  const pg = usePaged(filtered);
  const showToast=(m)=>{setToast(m); setTimeout(()=>setToast(''),2200)};
  const upsert=(e)=>{e.preventDefault(); const f=new FormData(e.target); const data={name:f.get('name'),description:f.get('description'),price:Number(f.get('price')),duration:f.get('duration'),benefits:f.get('benefits'),active:f.get('active')==='true'}; if(modal.mode==='edit') save(list=>list.map(p=>p.id===modal.item.id?{...p,...data}:p)); else save(list=>[{id:uid(),...data},...list]); setModal(null); showToast('Plano guardado.'); };
  const countClients = (plan) => subs.filter(s=>s.plan===plan && s.status!=='Cancelada').length;
  return <PageShell title="Planos" action={<button className="primary-btn compact" onClick={()=>setModal({mode:'create'})}>Novo plano</button>}>
    <Toolbar q={q} setQ={setQ} placeholder="Pesquisar planos"/>
    <Table head={['PLANO','PREÇO','DURAÇÃO','CLIENTES','ESTADO','AÇÕES']} rows={pg.slice.map(p=><tr key={p.id}><td><b>{p.name}</b><div className="muted">{p.description}</div></td><td>{fmtKz(p.price)}</td><td>{p.duration}</td><td>{countClients(p.name)}</td><td><StatusBadge value={p.active?'Ativo':'Inativo'}/></td><td className="actions"><IconBtn title="Editar" onClick={()=>setModal({mode:'edit',item:p})}><Pencil size={18}/></IconBtn><IconBtn title={p.active?'Desativar':'Ativar'} onClick={()=>{save(list=>list.map(x=>x.id===p.id?{...x,active:!x.active}:x)); showToast('Estado do plano atualizado.');}}>{p.active?<Ban size={18}/>:<CheckCircle size={18}/>}</IconBtn><IconBtn title="Eliminar" danger onClick={()=>setConfirm({message:`Eliminar plano ${p.name}?`, onConfirm:()=>{save(list=>list.filter(x=>x.id!==p.id)); setConfirm(null); showToast('Plano eliminado.');}})}><Trash2 size={18}/></IconBtn></td></tr>)}/>
    <Pagination pg={pg}/>
    {modal && <Modal title={modal.mode==='edit'?'Editar plano':'Novo plano'} onClose={()=>setModal(null)}><form className="form-grid" onSubmit={upsert}><Field label="Nome"><input name="name" defaultValue={modal.item?.name||''} required/></Field><Field label="Preço (Kz)"><input name="price" type="number" min="0" defaultValue={modal.item?.price||''} required/></Field><Field label="Duração"><select name="duration" defaultValue={modal.item?.duration||'Mensal'}><option>Mensal</option><option>Trimestral</option><option>Anual</option></select></Field><Field label="Ativo"><select name="active" defaultValue={String(modal.item?.active ?? true)}><option value="true">Sim</option><option value="false">Não</option></select></Field><Field label="Descrição" full><input name="description" defaultValue={modal.item?.description||''} required/></Field><Field label="Serviços/benefícios" full><textarea name="benefits" rows="3" defaultValue={modal.item?.benefits||''} required/></Field><div className="modal-actions full"><button type="button" className="btn ghost" onClick={()=>setModal(null)}>Cancelar</button><button className="btn primary" type="submit">Guardar</button></div></form></Modal>}
    {confirm && <Confirm message={confirm.message} onCancel={()=>setConfirm(null)} onConfirm={confirm.onConfirm}/>}
    {toast && <div className="toast">{toast}</div>}
  </PageShell>;
}

function SubscriptionsPage() {
  const [items, save] = useStore('subscriptions');
  const [users] = useStore('users'); const [plans] = useStore('plans');
  const [q,setQ]=useState(''); const [status,setStatus]=useState('Todos'); const [modal,setModal]=useState(null); const [confirm,setConfirm]=useState(null); const [toast,setToast]=useState('');
  const filtered = items.filter(s=>`${s.client} ${s.plan}`.toLowerCase().includes(q.toLowerCase()) && (status==='Todos'||s.status===status));
  const pg = usePaged(filtered);
  const showToast=(m)=>{setToast(m); setTimeout(()=>setToast(''),2200)};
  const upsert=(e)=>{e.preventDefault(); const f=new FormData(e.target); const data={client:f.get('client'),plan:f.get('plan'),start:f.get('start'),end:f.get('end'),status:f.get('status')}; if(modal.mode==='edit') save(list=>list.map(s=>s.id===modal.item.id?{...s,...data}:s)); else save(list=>[{id:uid(),...data},...list]); setModal(null); showToast('Assinatura guardada.'); };
  return <PageShell title="Assinaturas" action={<button className="primary-btn compact" onClick={()=>setModal({mode:'create'})}>Nova assinatura</button>}>
    <Toolbar q={q} setQ={setQ} placeholder="Pesquisar por cliente ou plano"><select className="filter-select" value={status} onChange={e=>setStatus(e.target.value)}><option>Todos</option><option>Ativa</option><option>Pendente</option><option>Expirada</option><option>Cancelada</option></select></Toolbar>
    <Table head={['CLIENTE','PLANO','INÍCIO','VENCIMENTO','ESTADO','AÇÕES']} rows={pg.slice.map(s=><tr key={s.id}><td><b>{s.client}</b></td><td>{s.plan}</td><td>{s.start}</td><td>{s.end}</td><td><StatusBadge value={s.status}/></td><td className="actions"><IconBtn title="Editar" onClick={()=>setModal({mode:'edit',item:s})}><Pencil size={18}/></IconBtn><IconBtn title="Renovar" onClick={()=>{save(list=>list.map(x=>x.id===s.id?{...x,status:'Ativa'}:x)); showToast('Assinatura renovada.');}}><RefreshCw size={18}/></IconBtn><IconBtn title="Cancelar" danger onClick={()=>setConfirm({message:`Cancelar assinatura de ${s.client}?`, onConfirm:()=>{save(list=>list.map(x=>x.id===s.id?{...x,status:'Cancelada'}:x)); setConfirm(null); showToast('Assinatura cancelada.');}})}><X size={18}/></IconBtn></td></tr>)}/>
    <Pagination pg={pg}/>
    {modal && <Modal title={modal.mode==='edit'?'Editar assinatura':'Nova assinatura'} onClose={()=>setModal(null)}><form className="form-grid" onSubmit={upsert}><Field label="Cliente"><select name="client" defaultValue={modal.item?.client||users[0]?.name}>{users.map(u=><option key={u.id}>{u.name}</option>)}</select></Field><Field label="Plano"><select name="plan" defaultValue={modal.item?.plan||plans[0]?.name}>{plans.map(p=><option key={p.id}>{p.name}</option>)}</select></Field><Field label="Início"><input type="date" name="start" defaultValue={modal.item?.start||''} required/></Field><Field label="Vencimento"><input type="date" name="end" defaultValue={modal.item?.end||''} required/></Field><Field label="Estado" full><select name="status" defaultValue={modal.item?.status||'Pendente'}><option>Ativa</option><option>Pendente</option><option>Expirada</option><option>Cancelada</option></select></Field><div className="modal-actions full"><button type="button" className="btn ghost" onClick={()=>setModal(null)}>Cancelar</button><button className="btn primary" type="submit">Guardar</button></div></form></Modal>}
    {confirm && <Confirm message={confirm.message} onCancel={()=>setConfirm(null)} onConfirm={confirm.onConfirm}/>}
    {toast && <div className="toast">{toast}</div>}
  </PageShell>;
}

function ConsultanciesPage() {
  const [items, save] = useStore('consultancies');
  const [consultants, saveConsultants] = useStore('consultants');
  const [users] = useStore('users');
  const [q,setQ]=useState(''); const [status,setStatus]=useState('Todos'); const [modal,setModal]=useState(null); const [consultantModal,setConsultantModal]=useState(false); const [toast,setToast]=useState('');
  const filtered = items.filter(c=>`${c.client} ${c.consultant} ${c.service}`.toLowerCase().includes(q.toLowerCase()) && (status==='Todos'||c.status===status));
  const pg = usePaged(filtered);
  const showToast=(m)=>{setToast(m); setTimeout(()=>setToast(''),2200)};
  const upsert=(e)=>{e.preventDefault(); const f=new FormData(e.target); const data={client:f.get('client'),consultant:f.get('consultant'),service:f.get('service'),date:f.get('date'),status:f.get('status'),notes:f.get('notes')}; if(modal.mode==='edit') save(list=>list.map(c=>c.id===modal.item.id?{...c,...data}:c)); else save(list=>[{id:uid(),...data},...list]); setModal(null); showToast('Consultoria guardada.'); };
  const addConsultant=(e)=>{e.preventDefault(); const f=new FormData(e.target); saveConsultants(list=>[{id:uid(),name:f.get('name'),specialty:f.get('specialty'),email:f.get('email')},...list]); setConsultantModal(false); showToast('Consultor cadastrado.'); };
  return <PageShell title="Consultorias" action={<div className="head-actions"><button className="btn ghost" onClick={()=>setConsultantModal(true)}>Novo consultor</button><button className="primary-btn compact" onClick={()=>setModal({mode:'create'})}>Nova consultoria</button></div>}>
    <Toolbar q={q} setQ={setQ} placeholder="Pesquisar por cliente, consultor ou serviço"><select className="filter-select" value={status} onChange={e=>setStatus(e.target.value)}><option>Todos</option><option>Agendada</option><option>Pendente</option><option>Concluída</option><option>Cancelada</option></select></Toolbar>
    <Table head={['CLIENTE','CONSULTOR','SERVIÇO','DATA','ESTADO','AÇÕES']} rows={pg.slice.map(c=><tr key={c.id}><td><b>{c.client}</b></td><td>{c.consultant}</td><td>{c.service}</td><td>{c.date}</td><td><StatusBadge value={c.status}/></td><td className="actions"><IconBtn title="Ver" onClick={()=>setModal({mode:'view',item:c})}><Eye size={18}/></IconBtn><IconBtn title="Editar" onClick={()=>setModal({mode:'edit',item:c})}><Pencil size={18}/></IconBtn></td></tr>)}/>
    <Pagination pg={pg}/>
    {modal && modal.mode==='view' && <Modal title="Detalhes da consultoria" onClose={()=>setModal(null)}><div className="detail-grid"><div><b>Cliente</b><span>{modal.item.client}</span></div><div><b>Consultor</b><span>{modal.item.consultant}</span></div><div><b>Serviço</b><span>{modal.item.service}</span></div><div><b>Data</b><span>{modal.item.date}</span></div><div><b>Estado</b><StatusBadge value={modal.item.status}/></div></div><h4 className="subhead">Notas</h4><p className="muted">{modal.item.notes||'Sem notas.'}</p></Modal>}
    {modal && (modal.mode==='edit'||modal.mode==='create') && <Modal title={modal.mode==='edit'?'Editar consultoria':'Nova consultoria'} onClose={()=>setModal(null)}><form className="form-grid" onSubmit={upsert}><Field label="Cliente"><select name="client" defaultValue={modal.item?.client||users[0]?.name}>{users.map(u=><option key={u.id}>{u.name}</option>)}</select></Field><Field label="Consultor"><select name="consultant" defaultValue={modal.item?.consultant||consultants[0]?.name}>{consultants.map(c=><option key={c.id}>{c.name}</option>)}</select></Field><Field label="Serviço" full><input name="service" defaultValue={modal.item?.service||''} required/></Field><Field label="Data"><input type="date" name="date" defaultValue={modal.item?.date||''} required/></Field><Field label="Estado"><select name="status" defaultValue={modal.item?.status||'Pendente'}><option>Agendada</option><option>Pendente</option><option>Concluída</option><option>Cancelada</option></select></Field><Field label="Notas" full><textarea name="notes" rows="3" defaultValue={modal.item?.notes||''}/></Field><div className="modal-actions full"><button type="button" className="btn ghost" onClick={()=>setModal(null)}>Cancelar</button><button className="btn primary" type="submit">Guardar</button></div></form></Modal>}
    {consultantModal && <Modal title="Novo consultor" onClose={()=>setConsultantModal(false)}><form className="form-grid" onSubmit={addConsultant}><Field label="Nome"><input name="name" required/></Field><Field label="Especialidade"><input name="specialty" required/></Field><Field label="Email" full><input name="email" type="email" required/></Field><div className="modal-actions full"><button type="button" className="btn ghost" onClick={()=>setConsultantModal(false)}>Cancelar</button><button className="btn primary" type="submit">Guardar</button></div></form></Modal>}
    {toast && <div className="toast">{toast}</div>}
  </PageShell>;
}

function ReportsPage() {
  const data = getData();
  const [from, setFrom] = useState('2026-01-01');
  const [to, setTo] = useState('2026-12-31');
  const inRange = (d) => !d || (d >= from && d <= to);
  const subs = data.subscriptions.filter(s=>inRange(s.start));
  const consults = data.consultancies.filter(c=>inRange(c.date));
  const totalUsers = data.users.length;
  const activeSubs = subs.filter(s=>s.status==='Ativa').length;
  const expiredSubs = subs.filter(s=>s.status==='Expirada').length;
  const byPlan = data.plans.map(p=>{
    const count = subs.filter(s=>s.plan===p.name && s.status!=='Cancelada').length;
    return { plan: p.name, count, revenue: count * Number(p.price||0) };
  });
  const done = consults.filter(c=>c.status==='Concluída').length;
  const pending = consults.filter(c=>c.status!=='Concluída' && c.status!=='Cancelada').length;
  const exportCSV = () => {
    const rows = [['Relatório','Valor'],['Total utilizadores',totalUsers],['Assinaturas ativas',activeSubs],['Assinaturas expiradas',expiredSubs],['Consultorias realizadas',done],['Consultorias pendentes',pending],[],['Plano','Contratações','Receita'],...byPlan.map(r=>[r.plan,r.count,r.revenue])];
    const csv = rows.map(r=>r.join(',')).join('\n');
    const blob = new Blob([csv],{type:'text/csv;charset=utf-8;'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='relatorio-alura.csv'; a.click();
  };
  const exportPDF = () => { window.print(); };
  return <PageShell title="Relatórios" action={<div className="head-actions"><button className="btn ghost" onClick={exportCSV}>Exportar Excel</button><button className="primary-btn compact" onClick={exportPDF}>Exportar PDF</button></div>}>
    <div className="filters-row"><Field label="De"><input type="date" value={from} onChange={e=>setFrom(e.target.value)}/></Field><Field label="Até"><input type="date" value={to} onChange={e=>setTo(e.target.value)}/></Field></div>
    <section className="metric-grid report-grid">
      <article className="metric-card"><div className="metric-top"><span>Total de utilizadores</span></div><div className="metric-value">{totalUsers}</div></article>
      <article className="metric-card"><div className="metric-top"><span>Assinaturas ativas</span></div><div className="metric-value">{activeSubs}</div></article>
      <article className="metric-card"><div className="metric-top"><span>Assinaturas expiradas</span></div><div className="metric-value">{expiredSubs}</div></article>
      <article className="metric-card"><div className="metric-top"><span>Consultorias</span></div><div className="metric-value">{done}/{pending}</div><div className="metric-delta"><span>Realizadas / Pendentes</span></div></article>
    </section>
    <section className="panel table-panel"><div className="panel-heading"><div><h2>Planos e receita</h2></div></div><div className="table-wrap"><table><thead><tr><th>PLANO</th><th>CONTRATAÇÕES</th><th>RECEITA</th></tr></thead><tbody>{byPlan.map(r=><tr key={r.plan}><td><b>{r.plan}</b></td><td>{r.count}</td><td>{fmtKz(r.revenue)}</td></tr>)}</tbody></table></div></section>
  </PageShell>;
}

function Dashboard() {
  const [loading,setLoading]=useState(true);
  const data = getData();
  useEffect(()=>{ const t=setTimeout(()=>setLoading(false),500); return ()=>clearTimeout(t); },[]);
  if (loading) return <DashboardSkeleton/>;
  const totalClients = data.users.length;
  const activeSubs = data.subscriptions.filter(s=>s.status==='Ativa').length;
  const consultsInProgress = data.consultancies.filter(c=>['Agendada','Pendente'].includes(c.status)).length;
  const revenue = data.plans.reduce((acc,p)=>acc + p.price * data.subscriptions.filter(s=>s.plan===p.name && s.status!=='Cancelada').length, 0);
  const recent = [
    ...data.users.slice(0,2).map(u=>({text:`Utilizador: ${u.name}`, date:u.createdAt})),
    ...data.subscriptions.slice(0,2).map(s=>({text:`Assinatura ${s.status.toLowerCase()}: ${s.client}`, date:s.start})),
    ...data.consultancies.slice(0,2).map(c=>({text:`Consultoria ${c.status.toLowerCase()}: ${c.client}`, date:c.date})),
  ].slice(0,5);
  return <div className="content page-enter"><div className="page-head"><div><h1>Visão geral</h1></div></div>
    <section className="metric-grid">
      <Metric label="Total de clientes" value={totalClients} icon={Users} color="violet"/>
      <Metric label="Assinaturas ativas" value={activeSubs} icon={CreditCard} color="green"/>
      <Metric label="Consultorias em andamento" value={consultsInProgress} icon={Briefcase} color="blue"/>
      <Metric label="Receita dos planos" value={fmtKz(revenue)} icon={Wallet} color="orange"/>
    </section>
    <section className="dashboard-grid lower-grid">
      <article className="panel table-panel"><div className="panel-heading"><div><h2>Atividades recentes</h2></div></div><div className="table-wrap"><table><thead><tr><th>ATIVIDADE</th><th>DATA</th></tr></thead><tbody>{recent.map((r,i)=><tr key={i}><td>{r.text}</td><td>{r.date}</td></tr>)}</tbody></table></div></article>
      <article className="panel alerts-panel"><div className="panel-heading"><div><h2>Resumo rápido</h2></div></div>
        <div className="attention-item"><span className="attention-icon blue"><Package size={18}/></span><div><b>Planos ativos</b><small>{data.plans.filter(p=>p.active).length} planos</small></div></div>
        <div className="attention-item"><span className="attention-icon amber"><Clock3 size={18}/></span><div><b>Assinaturas pendentes</b><small>{data.subscriptions.filter(s=>s.status==='Pendente').length} pendentes</small></div></div>
        <div className="attention-item"><span className="attention-icon rose"><Activity size={18}/></span><div><b>Consultorias pendentes</b><small>{data.consultancies.filter(c=>c.status==='Pendente').length} pendentes</small></div></div>
      </article>
    </section>
  </div>;
}
function Metric({label,value,icon:Icon,color}){return <article className="metric-card"><div className="metric-top"><span>{label}</span><i className={`metric-icon ${color}`}><Icon size={17}/></i></div><div className="metric-value">{value}</div></article>}

function PageShell({title,action,children}){return <div className="content page-enter"><div className="page-head"><div><h1>{title}</h1></div>{action}</div>{children}</div>}
function Toolbar({q,setQ,placeholder,children}){return <div className="module-toolbar"><div className="search-input"><Search size={18}/><input placeholder={placeholder} value={q} onChange={e=>setQ(e.target.value)}/></div>{children}</div>}
function Table({head,rows}){return <section className="panel table-panel module-table"><div className="table-wrap"><table><thead><tr>{head.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{rows.length?rows:<tr><td colSpan={head.length} className="empty-cell">Sem registos.</td></tr>}</tbody></table></div></section>}
function Pagination({pg}){if(pg.pages<=1) return null; return <div className="pagination"><button className="btn ghost sm" disabled={pg.page===1} onClick={()=>pg.setPage(p=>Math.max(1,p-1))}><ChevronLeft size={16}/>Anterior</button><span>Página {pg.page} de {pg.pages}</span><button className="btn ghost sm" disabled={pg.page===pg.pages} onClick={()=>pg.setPage(p=>Math.min(pg.pages,p+1))}>Seguinte<ChevronRight size={16}/></button></div>}

function ModulePage({title}) { const [loading,setLoading]=useState(true); useEffect(()=>{ setLoading(true); const t=setTimeout(()=>setLoading(false),500); return ()=>clearTimeout(t); },[title]); if (loading) return <ModuleSkeleton title={title}/>; return <div className="content page-enter"><div className="page-head"><div><h1>{title}</h1></div></div><section className="panel table-panel module-table"><div className="empty-state">Módulo em atualização.</div></section></div>; }

function Sk({w='100%',h=16,r=8,c=''}){return <div className={`sk ${c}`} style={{width:w,height:h,borderRadius:r}}/>}
function DashboardSkeleton(){return <div className="content"><div className="page-head"><div><Sk w={220} h={38}/></div></div><section className="metric-grid">{[1,2,3,4].map(i=><article className="metric-card" key={i}><Sk w={140} h={14}/><Sk w={120} h={34} c="mt"/></article>)}</section><section className="dashboard-grid lower-grid"><article className="panel table-panel"><div style={{padding:'0 22px 18px'}}><Sk w={180} h={22}/></div><div style={{padding:'0 22px 22px'}}>{[1,2,3,4].map(i=><Sk key={i} h={18} c="mt"/>)}</div></article><article className="panel alerts-panel"><Sk w={160} h={22}/>{[1,2,3].map(i=><Sk key={i} h={56} c="mt"/>)}</article></section></div>}
function ModuleSkeleton({title}){return <div className="content"><div className="page-head"><div><Sk w={Math.max(180,(title||'').length*18)} h={38}/></div><Sk w={160} h={44}/></div><section className="panel table-panel module-table"><div className="module-toolbar"><Sk w={320} h={44}/></div><div style={{padding:22}}>{[1,2,3,4,5].map(i=><Sk key={i} h={20} c="mt"/>)}</div></section></div>}
export default App;

function ProfilePage() {
  const [toast,setToast]=useState('');
  const save=(e)=>{e.preventDefault(); setToast('Perfil atualizado.'); setTimeout(()=>setToast(''),2200);};
  return <div className="content page-enter"><div className="page-head"><div><h1>Meu perfil</h1></div></div>
    <section className="panel profile-panel"><form className="form-grid" onSubmit={save}>
      <div className="profile-hero full"><span className="avatar avatar-lg">AM</span><div><b>Admin Manager</b><span className="muted">admin@alura.ao</span></div></div>
      <Field label="Nome"><input name="name" defaultValue="Admin Manager" required/></Field>
      <Field label="Email"><input name="email" type="email" defaultValue="admin@alura.ao" required/></Field>
      <Field label="Telefone"><input name="phone" defaultValue="923000000"/></Field>
      <Field label="Função"><input name="role" defaultValue="Administrador" disabled/></Field>
      <div className="modal-actions full"><button className="btn primary" type="submit">Guardar alterações</button></div>
    </form></section>
    {toast && <div className="toast">{toast}</div>}
  </div>;
}

function IconBtn({children,title,onClick,danger}){return <button className={`icon-action ${danger?'danger':''}`} title={title} aria-label={title} onClick={onClick}>{children}</button>}
