import React, { useEffect, useMemo, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Activity, ArrowDownLeft, Ban, Briefcase, CalendarDays, Check, CheckCircle, ChevronDown, ChevronLeft, ChevronRight, Clock3, CreditCard, Eye, FileText, LayoutDashboard, LogOut, Menu, Moon, Package, PanelLeft, Pencil, RefreshCw, Search, Settings, ShieldCheck, Sun, Ticket, Trash2, UserCircle, Users, Wallet, X, Wifi } from 'lucide-react';
import { logoutAdmin } from './services/api.js';
import { getData, updateCollection, fmtKz } from './services/store.js';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

import LandingPage from './pages/LandingPage.jsx';

const nav = [
  { label: 'Visão geral', path: '/admin', icon: LayoutDashboard },
  { label: 'Utilizadores', path: '/admin/users', icon: Users },
  { label: 'Planos', path: '/admin/plans', icon: Package },
  { label: 'Assinaturas', path: '/admin/subscriptions', icon: CreditCard },
  { label: 'Consultorias', path: '/admin/consultancies', icon: Briefcase },
  { label: 'Relatórios', path: '/admin/reports', icon: FileText },
  { label: 'Reservas e bilhetes', path: '/admin/bookings', icon: Ticket },
  { label: 'Configurações', path: '/admin/settings', icon: Settings },
];
const uid = () => 'id-' + Math.random().toString(36).slice(2, 10);

function App() {
  const [auth, setAuth] = useState(sessionStorage.getItem('alura-admin') === 'true');
  const [role, setRole] = useState('admin');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState(() => localStorage.getItem('alura-theme') || 'light');
  const navigate = useNavigate();
  const location = useLocation();
  const active = nav.find(n => n.path === location.pathname) || { label: 'Meu perfil' };
  const normalizedSearch = searchQuery.trim().toLocaleLowerCase('pt');
  const searchResults = normalizedSearch ? [
    ...nav.filter(item=>item.label.toLocaleLowerCase('pt').includes(normalizedSearch)).map(item=>({type:'page',label:item.label,detail:'Abrir secção',path:item.path,Icon:item.icon})),
    ...(getData().users||[]).filter(user=>`${user.name} ${user.email} ${user.phone}`.toLocaleLowerCase('pt').includes(normalizedSearch)).map(user=>({type:'user',label:user.name,detail:`${user.email} · ${user.phone}`,query:user.name,Icon:Users})),
  ].slice(0,8) : [];
  const selectSearchResult = result => {
    if (result.type==='user') navigate(`/admin/users?search=${encodeURIComponent(result.query)}`);
    else navigate(result.path);
    setSearchOpen(false);
  };
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('alura-theme', theme); }, [theme]);
  useEffect(() => { setProfileOpen(false); setMobileMenu(false); }, [location.pathname]);
  useEffect(() => {
    const onKeyDown = event => {
      if (event.key === 'Escape') setSearchOpen(false);
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setSearchOpen(true); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
  useEffect(() => { if (searchOpen) document.querySelector('.search-modal-input')?.focus(); }, [searchOpen]);
  const login = (e) => { e.preventDefault(); sessionStorage.setItem('alura-admin','true'); sessionStorage.setItem('alura-role','admin'); setRole('admin'); setAuth(true); navigate('/admin'); };
  const logout = async () => { try { await logoutAdmin(); } finally { setAuth(false); setProfileOpen(false); navigate('/login'); } };
  if (location.pathname === '/') return <LandingPage />;
  if (!auth && location.pathname !== '/login') return <Navigate to="/login" replace />;
  if (auth && location.pathname === '/login') return <Navigate to="/admin" replace />;
  if (location.pathname === '/login') return <Login onLogin={login} theme={theme} setTheme={setTheme}/>;
  return <div className={`app-shell ${sidebarOpen ? '' : 'sidebar-collapsed'}`}>
    <aside className={`sidebar ${mobileMenu ? 'open' : ''} ${sidebarOpen ? '' : 'collapsed'}`}>
      <div className="brand"><img className="brand-logo" src="/logo-alura.png" alt="ALURA Pay"/><button className="close-menu" onClick={()=>setMobileMenu(false)} aria-label="Fechar menu"><X/></button></div>
      <nav>{nav.map(({label,path,icon:Icon})=><button key={path} className={`nav-item ${active.path===path?'selected':''}`} title={label} onClick={()=>{navigate(path);setMobileMenu(false)}}><Icon size={20}/><span className="nav-label">{label}</span></button>)}</nav>
    </aside>
    {mobileMenu&&<div className="scrim" onClick={()=>setMobileMenu(false)}/>}
    <main className="main-area"><header className="topbar"><div className="topbar-left"><button className="icon-btn" onClick={()=>{ if(window.innerWidth<=850) setMobileMenu(v=>!v); else setSidebarOpen(v=>!v); }} aria-label="Alternar menu"><PanelLeft size={20}/></button><div className="crumb"><span>ALURA Pay</span><ChevronRight size={14}/><b>{active.label}</b></div></div><div className="top-actions"><button className="search-trigger" aria-label="Pesquisar" onClick={()=>setSearchOpen(true)}><Search size={17}/><span>Pesquisar</span><kbd>⌘ K</kbd></button><button className="icon-btn theme-btn" aria-label="Alternar tema" onClick={()=>setTheme(t=>t==='dark'?'light':'dark')}>{theme==='dark'?<Sun size={19}/>:<Moon size={19}/>}</button><span className="divider"/><div className="profile-wrap"><button className="profile-trigger" onClick={()=>setProfileOpen(v=>!v)}><span className="avatar">AM</span><span className="profile-name">Admin<small>Administrador</small></span><ChevronDown size={15}/></button>{profileOpen && <><div className="dropdown-scrim" onClick={()=>setProfileOpen(false)}/><div className="profile-dropdown"><button onClick={()=>{setProfileOpen(false); navigate('/admin/profile');}}><UserCircle size={18}/>Meu perfil</button><button onClick={logout}><LogOut size={18}/>Terminar sessão</button></div></>}</div></div></header>
      <Routes>
        <Route path="/admin" element={<Dashboard/>}/>
        <Route path="/admin/profile" element={<ProfilePage/>}/>
        <Route path="/admin/users" element={<UsersPage/>}/>
        <Route path="/admin/plans" element={<PlansPage/>}/>
        <Route path="/admin/subscriptions" element={<SubscriptionsPage/>}/>
        <Route path="/admin/consultancies" element={<ConsultanciesPage/>}/>
        <Route path="/admin/reports" element={<ReportsPage/>}/>
        <Route path="/admin/bookings" element={<BookingsPage/>}/>
        <Route path="/admin/settings" element={<SettingsPage/>}/>
      </Routes>
      {searchOpen&&<div className="search-overlay" onMouseDown={event=>{if(event.target===event.currentTarget)setSearchOpen(false)}}><div className="search-modal-wrap"><form className="search-modal" role="dialog" aria-modal="true" aria-label="Pesquisar no painel" onSubmit={event=>{event.preventDefault();if(searchResults[0])selectSearchResult(searchResults[0]);}}><Search size={21}/><input className="search-modal-input" autoComplete="off" placeholder="Pesquisar no painel..." value={searchQuery} onChange={event=>setSearchQuery(event.target.value)}/>{searchQuery&&<button type="button" className="search-clear" onClick={()=>setSearchQuery('')} aria-label="Limpar pesquisa"><X size={17}/></button>}<button type="button" className="search-escape" onClick={()=>setSearchOpen(false)}>ESC</button></form>{normalizedSearch&&<div className="search-suggestions">{searchResults.length ? searchResults.map((result,index)=><button type="button" className="search-suggestion" key={`${result.type}-${result.label}-${index}`} onClick={()=>selectSearchResult(result)}><span className="search-suggestion-icon"><result.Icon size={18}/></span><span className="search-suggestion-copy"><b>{result.label}</b><small>{result.detail}</small></span><ChevronRight size={16}/></button>) : <div className="search-no-results">Nenhum resultado para “{searchQuery}”</div>}</div>}</div></div>}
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
function SuccessNotice({message}) { return <div className="toast success-toast" role="status"><CheckCircle size={19}/><span>{message}</span></div>; }
function Field({label,children,full}){return <label className={`field ${full?'full':''}`}><span>{label}</span>{children}</label>}
function StatusBadge({value}){const v=(value||'').toLowerCase(); const cls=v.includes('confirm')||v.includes('ativ')||v.includes('concl')||v.includes('pago')?'confirmed':v.includes('pend')||v.includes('agend')?'pending':v.includes('expir')||v.includes('bloq')||v.includes('cancel')||v.includes('reembolsado')?'danger':'pending'; return <span className={`status ${cls}`}>{value}</span>}

function UsersPage() {
  const [items, save] = useStore('users');
  const location = useLocation();
  const [q, setQ] = useState(()=>new URLSearchParams(location.search).get('search')||''); const [status, setStatus] = useState('Todos');
  useEffect(()=>{setQ(new URLSearchParams(location.search).get('search')||'');},[location.search]);
  const [modal, setModal] = useState(null); const [confirm, setConfirm] = useState(null); const [toast, setToast] = useState('');
  const filtered = useMemo(()=>items.filter(u => (`${u.name} ${u.email} ${u.phone}`).toLowerCase().includes(q.toLowerCase()) && (status==='Todos'||u.status===status)), [items,q,status]);
  const pg = usePaged(filtered);
  const showToast = (m)=>{setToast(m); setTimeout(()=>setToast(''),2200)};
  const upsert = (e) => { e.preventDefault(); const f = new FormData(e.target); const data = { name:f.get('name'), email:f.get('email'), phone:f.get('phone'), status:f.get('status'), plan:f.get('plan') };
    if (modal.mode==='edit') save(list=>list.map(u=>u.id===modal.item.id?{...u,...data,activities:[...u.activities,`Editado em ${new Date().toLocaleDateString('pt-AO')}`]}:u));
    else save(list=>[{id:uid(),...data,createdAt:new Date().toISOString().slice(0,10),activities:['Conta criada']},...list]);
    const message = modal.mode==='edit' ? 'Utilizador atualizado com sucesso.' : 'Utilizador cadastrado com sucesso.';
    setModal(null); showToast(message);
  };
  const setStatusAction = (u, next) => setConfirm({message:`Alterar estado de ${u.name} para "${next}"?`, onConfirm:()=>{ save(list=>list.map(x=>x.id===u.id?{...x,status:next,activities:[...x.activities,`Estado: ${next}`]}:x)); setConfirm(null); showToast('Estado atualizado.'); }});
  return <PageShell title="Utilizadores" action={<button className="primary-btn compact" onClick={()=>setModal({mode:'create'})}>Adicionar utilizador</button>}>
    <Toolbar q={q} setQ={setQ} placeholder="Pesquisar por nome, telefone ou e-mail"><select className="filter-select" value={status} onChange={e=>{setStatus(e.target.value)}}><option>Todos</option><option>Ativo</option><option>Pendente</option><option>Bloqueado</option></select></Toolbar>
    <Table head={['UTILIZADOR','CONTACTO','PLANO','ESTADO','AÇÕES']} rows={pg.slice.map(u=><tr key={u.id}><td className="user-cell"><span className="table-avatar">{u.name.split(' ').map(s=>s[0]).slice(0,2).join('')}</span><b>{u.name}</b></td><td><div>{u.email}</div><small className="muted">{u.phone}</small></td><td>{u.plan}</td><td><StatusBadge value={u.status}/></td><td className="actions"><IconBtn title="Ver" onClick={()=>setModal({mode:'view',item:u})}><Eye size={18}/></IconBtn><IconBtn title="Editar" onClick={()=>setModal({mode:'edit',item:u})}><Pencil size={18}/></IconBtn><IconBtn title={u.status==='Ativo'?'Bloquear':'Ativar'} onClick={()=>setStatusAction(u,u.status==='Ativo'?'Bloqueado':'Ativo')}>{u.status==='Ativo'?<Ban size={18}/>:<CheckCircle size={18}/>}</IconBtn><IconBtn title="Eliminar" danger onClick={()=>setConfirm({message:`Tens a certeza de que queres eliminar o utilizador ${u.name}?`,onConfirm:()=>{save(list=>list.filter(x=>x.id!==u.id));setConfirm(null);showToast('Utilizador eliminado com sucesso.');}})}><Trash2 size={18}/></IconBtn></td></tr>)}/>
    <Pagination pg={pg}/>
    {modal && modal.mode==='view' && <Modal title="Detalhes do utilizador" onClose={()=>setModal(null)}><div className="detail-grid"><div><b>Nome</b><span>{modal.item.name}</span></div><div><b>Email</b><span>{modal.item.email}</span></div><div><b>Telefone</b><span>{modal.item.phone}</span></div><div><b>Plano</b><span>{modal.item.plan}</span></div><div><b>Estado</b><StatusBadge value={modal.item.status}/></div></div><h4 className="subhead">Histórico de atividades</h4><ul className="simple-list">{modal.item.activities.map((a,i)=><li key={i}>{a}</li>)}</ul></Modal>}
    {modal && (modal.mode==='edit'||modal.mode==='create') && <Modal title={modal.mode==='edit'?'Editar utilizador':'Adicionar utilizador'} onClose={()=>setModal(null)}><form className="form-grid" onSubmit={upsert}><Field label="Nome"><input name="name" defaultValue={modal.item?.name||''} required/></Field><Field label="Email"><input name="email" type="email" defaultValue={modal.item?.email||''} required/></Field><Field label="Telefone"><input name="phone" defaultValue={modal.item?.phone||''} required/></Field><Field label="Plano"><select name="plan" defaultValue={modal.item?.plan||'Básico'}>{getData().plans.map(p=><option key={p.id}>{p.name}</option>)}</select></Field><Field label="Estado"><select name="status" defaultValue={modal.item?.status||'Ativo'}><option>Ativo</option><option>Pendente</option><option>Bloqueado</option></select></Field><div className="modal-actions full"><button type="button" className="btn ghost" onClick={()=>setModal(null)}>Cancelar</button><button className="btn primary" type="submit">Guardar</button></div></form></Modal>}
    {confirm && <Confirm message={confirm.message} onCancel={()=>setConfirm(null)} onConfirm={confirm.onConfirm}/>}
    {toast && <SuccessNotice message={toast}/>}
  </PageShell>;
}

function PlansPage() {
  const [items, save] = useStore('plans');
  const [subs] = useStore('subscriptions');
  const [q,setQ]=useState(''); const [modal,setModal]=useState(null); const [confirm,setConfirm]=useState(null); const [toast,setToast]=useState('');
  const filtered = items.filter(p=>`${p.name} ${p.description}`.toLowerCase().includes(q.toLowerCase()));
  const pg = usePaged(filtered);
  const showToast=(m)=>{setToast(m); setTimeout(()=>setToast(''),2200)};
  const upsert=(e)=>{e.preventDefault(); const f=new FormData(e.target); const data={name:f.get('name'),description:f.get('description'),price:Number(f.get('price')),duration:f.get('duration'),benefits:f.get('benefits'),active:f.get('active')==='true'}; if(modal.mode==='edit') save(list=>list.map(p=>p.id===modal.item.id?{...p,...data}:p)); else save(list=>[{id:uid(),...data},...list]); setModal(null); showToast(modal.mode==='edit'?'Plano atualizado com sucesso.':'Plano cadastrado com sucesso.'); };
  const countClients = (plan) => subs.filter(s=>s.plan===plan && s.status!=='Cancelada').length;
  return <PageShell title="Planos" action={<button className="primary-btn compact" onClick={()=>setModal({mode:'create'})}>Novo plano</button>}>
    <Toolbar q={q} setQ={setQ} placeholder="Pesquisar planos"/>
    <Table head={['PLANO','PREÇO','DURAÇÃO','CLIENTES','ESTADO','AÇÕES']} rows={pg.slice.map(p=><tr key={p.id}><td><b>{p.name}</b><div className="muted">{p.description}</div></td><td>{fmtKz(p.price)}</td><td>{p.duration}</td><td>{countClients(p.name)}</td><td><StatusBadge value={p.active?'Ativo':'Inativo'}/></td><td className="actions"><IconBtn title="Editar" onClick={()=>setModal({mode:'edit',item:p})}><Pencil size={18}/></IconBtn><IconBtn title={p.active?'Desativar':'Ativar'} onClick={()=>{save(list=>list.map(x=>x.id===p.id?{...x,active:!x.active}:x)); showToast('Estado do plano atualizado.');}}>{p.active?<Ban size={18}/>:<CheckCircle size={18}/>}</IconBtn><IconBtn title="Eliminar" danger onClick={()=>setConfirm({message:`Eliminar plano ${p.name}?`, onConfirm:()=>{save(list=>list.filter(x=>x.id!==p.id)); setConfirm(null); showToast('Plano eliminado.');}})}><Trash2 size={18}/></IconBtn></td></tr>)}/>
    <Pagination pg={pg}/>
    {modal && <Modal title={modal.mode==='edit'?'Editar plano':'Novo plano'} onClose={()=>setModal(null)}><form className="form-grid" onSubmit={upsert}><Field label="Nome"><input name="name" defaultValue={modal.item?.name||''} required/></Field><Field label="Preço (Kz)"><input name="price" type="number" min="0" defaultValue={modal.item?.price||''} required/></Field><Field label="Duração"><select name="duration" defaultValue={modal.item?.duration||'Mensal'}><option>Mensal</option><option>Trimestral</option><option>Anual</option></select></Field><Field label="Ativo"><select name="active" defaultValue={String(modal.item?.active ?? true)}><option value="true">Sim</option><option value="false">Não</option></select></Field><Field label="Descrição" full><input name="description" defaultValue={modal.item?.description||''} required/></Field><Field label="Serviços/benefícios" full><textarea name="benefits" rows="3" defaultValue={modal.item?.benefits||''} required/></Field><div className="modal-actions full"><button type="button" className="btn ghost" onClick={()=>setModal(null)}>Cancelar</button><button className="btn primary" type="submit">Guardar</button></div></form></Modal>}
    {confirm && <Confirm message={confirm.message} onCancel={()=>setConfirm(null)} onConfirm={confirm.onConfirm}/>}
    {toast && <SuccessNotice message={toast}/>}
  </PageShell>;
}

function SubscriptionsPage() {
  const [items, save] = useStore('subscriptions');
  const [users] = useStore('users'); const [plans] = useStore('plans');
  const [q,setQ]=useState(''); const [status,setStatus]=useState('Todos'); const [modal,setModal]=useState(null); const [confirm,setConfirm]=useState(null); const [toast,setToast]=useState('');
  const filtered = items.filter(s=>`${s.client} ${s.plan}`.toLowerCase().includes(q.toLowerCase()) && (status==='Todos'||s.status===status));
  const pg = usePaged(filtered);
  const showToast=(m)=>{setToast(m); setTimeout(()=>setToast(''),2200)};
  const upsert=(e)=>{e.preventDefault(); const f=new FormData(e.target); const data={client:f.get('client'),plan:f.get('plan'),start:f.get('start'),end:f.get('end'),status:f.get('status')}; if(modal.mode==='edit') save(list=>list.map(s=>s.id===modal.item.id?{...s,...data}:s)); else save(list=>[{id:uid(),...data},...list]); setModal(null); showToast(modal.mode==='edit'?'Assinatura atualizada com sucesso.':'Assinatura cadastrada com sucesso.'); };
  return <PageShell title="Assinaturas" action={<button className="primary-btn compact" onClick={()=>setModal({mode:'create'})}>Nova assinatura</button>}>
    <Toolbar q={q} setQ={setQ} placeholder="Pesquisar por cliente ou plano"><select className="filter-select" value={status} onChange={e=>setStatus(e.target.value)}><option>Todos</option><option>Ativa</option><option>Pendente</option><option>Expirada</option><option>Cancelada</option></select></Toolbar>
    <Table head={['CLIENTE','PLANO','INÍCIO','VENCIMENTO','ESTADO','AÇÕES']} rows={pg.slice.map(s=><tr key={s.id}><td><b>{s.client}</b></td><td>{s.plan}</td><td>{s.start}</td><td>{s.end}</td><td><StatusBadge value={s.status}/></td><td className="actions"><IconBtn title="Editar" onClick={()=>setModal({mode:'edit',item:s})}><Pencil size={18}/></IconBtn><IconBtn title="Renovar" onClick={()=>{save(list=>list.map(x=>x.id===s.id?{...x,status:'Ativa'}:x)); showToast('Assinatura renovada com sucesso.');}}><RefreshCw size={18}/></IconBtn><IconBtn title="Cancelar" danger onClick={()=>setConfirm({message:`Tens a certeza de que queres cancelar a assinatura de ${s.client}?`, onConfirm:()=>{save(list=>list.map(x=>x.id===s.id?{...x,status:'Cancelada'}:x)); setConfirm(null); showToast('Assinatura cancelada.');}})}><X size={18}/></IconBtn><IconBtn title="Eliminar" danger onClick={()=>setConfirm({message:`Tens a certeza de que queres eliminar a assinatura de ${s.client}?`,onConfirm:()=>{save(list=>list.filter(x=>x.id!==s.id));setConfirm(null);showToast('Assinatura eliminada com sucesso.');}})}><Trash2 size={18}/></IconBtn></td></tr>)}/>
    <Pagination pg={pg}/>
    {modal && <Modal title={modal.mode==='edit'?'Editar assinatura':'Nova assinatura'} onClose={()=>setModal(null)}><form className="form-grid" onSubmit={upsert}><Field label="Cliente"><select name="client" defaultValue={modal.item?.client||users[0]?.name}>{users.map(u=><option key={u.id}>{u.name}</option>)}</select></Field><Field label="Plano"><select name="plan" defaultValue={modal.item?.plan||plans[0]?.name}>{plans.map(p=><option key={p.id}>{p.name}</option>)}</select></Field><Field label="Início"><input type="date" name="start" defaultValue={modal.item?.start||''} required/></Field><Field label="Vencimento"><input type="date" name="end" defaultValue={modal.item?.end||''} required/></Field><Field label="Estado" full><select name="status" defaultValue={modal.item?.status||'Pendente'}><option>Ativa</option><option>Pendente</option><option>Expirada</option><option>Cancelada</option></select></Field><div className="modal-actions full"><button type="button" className="btn ghost" onClick={()=>setModal(null)}>Cancelar</button><button className="btn primary" type="submit">Guardar</button></div></form></Modal>}
    {confirm && <Confirm message={confirm.message} onCancel={()=>setConfirm(null)} onConfirm={confirm.onConfirm}/>}
    {toast && <SuccessNotice message={toast}/>}
  </PageShell>;
}

function ConsultanciesPage() {
  const [items, save] = useStore('consultancies');
  const [consultants, saveConsultants] = useStore('consultants');
  const [users] = useStore('users');
  const [q,setQ]=useState(''); const [status,setStatus]=useState('Todos'); const [modal,setModal]=useState(null); const [consultantModal,setConsultantModal]=useState(false); const [confirm,setConfirm]=useState(null); const [toast,setToast]=useState('');
  const filtered = items.filter(c=>`${c.client} ${c.consultant} ${c.service}`.toLowerCase().includes(q.toLowerCase()) && (status==='Todos'||c.status===status));
  const pg = usePaged(filtered);
  const showToast=(m)=>{setToast(m); setTimeout(()=>setToast(''),2200)};
  const upsert=(e)=>{e.preventDefault(); const f=new FormData(e.target); const data={client:f.get('client'),consultant:f.get('consultant'),service:f.get('service'),date:f.get('date'),status:f.get('status'),notes:f.get('notes')}; if(modal.mode==='edit') save(list=>list.map(c=>c.id===modal.item.id?{...c,...data}:c)); else save(list=>[{id:uid(),...data},...list]); setModal(null); showToast(modal.mode==='edit'?'Consultoria atualizada com sucesso.':'Consultoria cadastrada com sucesso.'); };
  const addConsultant=(e)=>{e.preventDefault(); const f=new FormData(e.target); saveConsultants(list=>[{id:uid(),name:f.get('name'),specialty:f.get('specialty'),email:f.get('email')},...list]); setConsultantModal(false); showToast('Consultor cadastrado com sucesso.'); };
  return <PageShell title="Consultorias" action={<div className="head-actions"><button className="btn ghost" onClick={()=>setConsultantModal(true)}>Novo consultor</button><button className="primary-btn compact" onClick={()=>setModal({mode:'create'})}>Nova consultoria</button></div>}>
    <Toolbar q={q} setQ={setQ} placeholder="Pesquisar por cliente, consultor ou serviço"><select className="filter-select" value={status} onChange={e=>setStatus(e.target.value)}><option>Todos</option><option>Agendada</option><option>Pendente</option><option>Concluída</option><option>Cancelada</option></select></Toolbar>
    <Table head={['CLIENTE','CONSULTOR','SERVIÇO','DATA','ESTADO','AÇÕES']} rows={pg.slice.map(c=><tr key={c.id}><td><b>{c.client}</b></td><td>{c.consultant}</td><td>{c.service}</td><td>{c.date}</td><td><StatusBadge value={c.status}/></td><td className="actions"><IconBtn title="Ver" onClick={()=>setModal({mode:'view',item:c})}><Eye size={18}/></IconBtn><IconBtn title="Editar" onClick={()=>setModal({mode:'edit',item:c})}><Pencil size={18}/></IconBtn><IconBtn title="Eliminar" danger onClick={()=>setConfirm({message:`Tens a certeza de que queres eliminar a consultoria de ${c.client}?`,onConfirm:()=>{save(list=>list.filter(x=>x.id!==c.id));setConfirm(null);showToast('Consultoria eliminada com sucesso.');}})}><Trash2 size={18}/></IconBtn></td></tr>)}/>
    <Pagination pg={pg}/>
    {modal && modal.mode==='view' && <Modal title="Detalhes da consultoria" onClose={()=>setModal(null)}><div className="detail-grid"><div><b>Cliente</b><span>{modal.item.client}</span></div><div><b>Consultor</b><span>{modal.item.consultant}</span></div><div><b>Serviço</b><span>{modal.item.service}</span></div><div><b>Data</b><span>{modal.item.date}</span></div><div><b>Estado</b><StatusBadge value={modal.item.status}/></div></div><h4 className="subhead">Notas</h4><p className="muted">{modal.item.notes||'Sem notas.'}</p></Modal>}
    {modal && (modal.mode==='edit'||modal.mode==='create') && <Modal title={modal.mode==='edit'?'Editar consultoria':'Nova consultoria'} onClose={()=>setModal(null)}><form className="form-grid" onSubmit={upsert}><Field label="Cliente"><select name="client" defaultValue={modal.item?.client||users[0]?.name}>{users.map(u=><option key={u.id}>{u.name}</option>)}</select></Field><Field label="Consultor"><select name="consultant" defaultValue={modal.item?.consultant||consultants[0]?.name}>{consultants.map(c=><option key={c.id}>{c.name}</option>)}</select></Field><Field label="Serviço" full><input name="service" defaultValue={modal.item?.service||''} required/></Field><Field label="Data"><input type="date" name="date" defaultValue={modal.item?.date||''} required/></Field><Field label="Estado"><select name="status" defaultValue={modal.item?.status||'Pendente'}><option>Agendada</option><option>Pendente</option><option>Concluída</option><option>Cancelada</option></select></Field><Field label="Notas" full><textarea name="notes" rows="3" defaultValue={modal.item?.notes||''}/></Field><div className="modal-actions full"><button type="button" className="btn ghost" onClick={()=>setModal(null)}>Cancelar</button><button className="btn primary" type="submit">Guardar</button></div></form></Modal>}
    {consultantModal && <Modal title="Novo consultor" onClose={()=>setConsultantModal(false)}><form className="form-grid" onSubmit={addConsultant}><Field label="Nome"><input name="name" required/></Field><Field label="Especialidade"><input name="specialty" required/></Field><Field label="Email" full><input name="email" type="email" required/></Field><div className="modal-actions full"><button type="button" className="btn ghost" onClick={()=>setConsultantModal(false)}>Cancelar</button><button className="btn primary" type="submit">Guardar</button></div></form></Modal>}
    {confirm && <Confirm message={confirm.message} onCancel={()=>setConfirm(null)} onConfirm={confirm.onConfirm}/>}
    {toast && <SuccessNotice message={toast}/>}
  </PageShell>;
}

function BookingsPage() {
  const [items, save] = useStore('bookings');
  const [users] = useStore('users');
  const [q,setQ]=useState(''); const [status,setStatus]=useState('Todos'); const [ticketType,setTicketType]=useState('Todos');
  const [modal,setModal]=useState(null); const [confirm,setConfirm]=useState(null); const [toast,setToast]=useState('');
  const filtered = items.filter(b => `${b.code} ${b.passenger} ${b.origin} ${b.destination} ${b.seat}`.toLowerCase().includes(q.toLowerCase()) && (status==='Todos'||b.status===status) && (ticketType==='Todos'||b.ticket===ticketType));
  const pg = usePaged(filtered);
  const showToast=(m)=>{setToast(m); setTimeout(()=>setToast(''),2200)};
  const revenue = items.filter(b=>['Confirmada','Concluída'].includes(b.status) && b.payment==='Pago').reduce((acc,b)=>acc+Number(b.price||0),0);
  const upsert=(e)=>{e.preventDefault(); const f=new FormData(e.target); const data={passenger:f.get('passenger'),origin:f.get('origin'),destination:f.get('destination'),date:f.get('date'),time:f.get('time'),seat:f.get('seat'),ticket:f.get('ticket'),price:Number(f.get('price')),status:f.get('status'),payment:f.get('payment')};
    if(modal.mode==='edit') save(list=>list.map(b=>b.id===modal.item.id?{...b,...data}:b));
    else save(list=>[{id:uid(),code:'ALU-'+Math.floor(1000+Math.random()*9000),...data},...list]);
    setModal(null); showToast(modal.mode==='edit'?'Reserva atualizada com sucesso.':'Reserva cadastrada com sucesso.');
  };
  const setStatusAction=(b,next,message)=>setConfirm({message,onConfirm:()=>{save(list=>list.map(x=>x.id===b.id?{...x,status:next}:x)); setConfirm(null); showToast(message.replace('?','.'));}});
  return <PageShell title="Reservas e bilhetes" action={<button className="primary-btn compact" onClick={()=>setModal({mode:'create'})}>Nova reserva</button>}>
    <section className="metric-grid report-grid">
      <Metric label="Total de reservas" value={items.length} icon={Ticket} color="violet"/>
      <Metric label="Confirmadas" value={items.filter(b=>b.status==='Confirmada').length} icon={CheckCircle} color="green"/>
      <Metric label="Pendentes" value={items.filter(b=>b.status==='Pendente').length} icon={Clock3} color="blue"/>
      <Metric label="Receita em bilhetes" value={fmtKz(revenue)} icon={Wallet} color="orange"/>
    </section>
    <Toolbar q={q} setQ={setQ} placeholder="Pesquisar por código, passageiro ou percurso">
      <select className="filter-select" value={status} onChange={e=>setStatus(e.target.value)}><option>Todos</option><option>Pendente</option><option>Confirmada</option><option>Concluída</option><option>Cancelada</option></select>
      <select className="filter-select" value={ticketType} onChange={e=>setTicketType(e.target.value)}><option>Todos</option><option>Estudante</option><option>Normal</option><option>Promocional</option></select>
    </Toolbar>
    <Table head={['CÓDIGO','PASSAGEIRO','PERCURSO','DATA/HORA','BILHETE','PREÇO','ESTADO','AÇÕES']} rows={pg.slice.map(b=><tr key={b.id}>
      <td><b>{b.code}</b></td>
      <td><b>{b.passenger}</b></td>
      <td>{b.origin} <span className="muted">→ {b.destination}</span></td>
      <td><div>{b.date}</div><small className="muted">{b.time} · Lugar {b.seat}</small></td>
      <td><div>{b.ticket}</div><small className="muted">{b.payment}</small></td>
      <td>{fmtKz(b.price)}</td>
      <td><StatusBadge value={b.status}/></td>
      <td className="actions">
        <IconBtn title="Ver" onClick={()=>setModal({mode:'view',item:b})}><Eye size={18}/></IconBtn>
        <IconBtn title="Editar" onClick={()=>setModal({mode:'edit',item:b})}><Pencil size={18}/></IconBtn>
        {b.status==='Pendente' && <IconBtn title="Confirmar" onClick={()=>setStatusAction(b,'Confirmada',`Confirmar reserva ${b.code}?`)}><CheckCircle size={18}/></IconBtn>}
        {b.status==='Confirmada' && <IconBtn title="Concluir" onClick={()=>setStatusAction(b,'Concluída',`Concluir reserva ${b.code}?`)}><Check size={18}/></IconBtn>}
        {!['Cancelada','Concluída'].includes(b.status) && <IconBtn title="Cancelar" danger onClick={()=>setStatusAction(b,'Cancelada',`Cancelar reserva ${b.code}?`)}><Ban size={18}/></IconBtn>}
        <IconBtn title="Eliminar" danger onClick={()=>setConfirm({message:`Eliminar reserva ${b.code}?`,onConfirm:()=>{save(list=>list.filter(x=>x.id!==b.id)); setConfirm(null); showToast('Reserva eliminada.');}})}><Trash2 size={18}/></IconBtn>
      </td>
    </tr>)}/>
    <Pagination pg={pg}/>
    {modal && modal.mode==='view' && <Modal title="Detalhes da reserva" onClose={()=>setModal(null)}><div className="detail-grid">
      <div><b>Código</b><span>{modal.item.code}</span></div>
      <div><b>Passageiro</b><span>{modal.item.passenger}</span></div>
      <div><b>Origem</b><span>{modal.item.origin}</span></div>
      <div><b>Destino</b><span>{modal.item.destination}</span></div>
      <div><b>Data</b><span>{modal.item.date}</span></div>
      <div><b>Hora</b><span>{modal.item.time}</span></div>
      <div><b>Lugar</b><span>{modal.item.seat}</span></div>
      <div><b>Bilhete</b><span>{modal.item.ticket}</span></div>
      <div><b>Preço</b><span>{fmtKz(modal.item.price)}</span></div>
      <div><b>Pagamento</b><StatusBadge value={modal.item.payment}/></div>
      <div><b>Estado</b><StatusBadge value={modal.item.status}/></div>
    </div></Modal>}
    {modal && (modal.mode==='edit'||modal.mode==='create') && <Modal title={modal.mode==='edit'?'Editar reserva':'Nova reserva'} onClose={()=>setModal(null)}><form className="form-grid" onSubmit={upsert}>
      <Field label="Passageiro"><select name="passenger" defaultValue={modal.item?.passenger||users[0]?.name}>{users.map(u=><option key={u.id}>{u.name}</option>)}</select></Field>
      <Field label="Tipo de bilhete"><select name="ticket" defaultValue={modal.item?.ticket||'Estudante'}><option>Estudante</option><option>Normal</option><option>Promocional</option></select></Field>
      <Field label="Origem"><input name="origin" defaultValue={modal.item?.origin||''} required/></Field>
      <Field label="Destino"><input name="destination" defaultValue={modal.item?.destination||''} required/></Field>
      <Field label="Data"><input type="date" name="date" defaultValue={modal.item?.date||''} required/></Field>
      <Field label="Hora"><input type="time" name="time" defaultValue={modal.item?.time||''} required/></Field>
      <Field label="Lugar"><input name="seat" defaultValue={modal.item?.seat||''} required/></Field>
      <Field label="Preço (Kz)"><input type="number" min="0" name="price" defaultValue={modal.item?.price||''} required/></Field>
      <Field label="Estado"><select name="status" defaultValue={modal.item?.status||'Pendente'}><option>Pendente</option><option>Confirmada</option><option>Concluída</option><option>Cancelada</option></select></Field>
      <Field label="Pagamento"><select name="payment" defaultValue={modal.item?.payment||'Pendente'}><option>Pendente</option><option>Pago</option><option>Reembolsado</option></select></Field>
      <div className="modal-actions full"><button type="button" className="btn ghost" onClick={()=>setModal(null)}>Cancelar</button><button className="btn primary" type="submit">Guardar</button></div>
    </form></Modal>}
    {confirm && <Confirm message={confirm.message} onCancel={()=>setConfirm(null)} onConfirm={confirm.onConfirm}/>}
    {toast && <SuccessNotice message={toast}/>}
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
  const usersInRange = data.users.filter(u=>inRange(u.createdAt)).length;
  const activeSubs = subs.filter(s=>s.status==='Ativa').length;
  const expiredSubs = subs.filter(s=>s.status==='Expirada').length;
  const byPlan = data.plans.map(p=>{
    const count = subs.filter(s=>s.plan===p.name && s.status!=='Cancelada').length;
    return { plan: p.name, count, revenue: count * Number(p.price||0) };
  });
  const done = consults.filter(c=>c.status==='Concluída').length;
  const pending = consults.filter(c=>c.status!=='Concluída' && c.status!=='Cancelada').length;
  const rangeRevenue = byPlan.reduce((sum,item)=>sum+item.revenue,0);
  const monthLabels = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
  const year = Number((from || new Date().toISOString().slice(0,10)).slice(0,4));
  const monthly = monthLabels.map((month,index)=>{
    const key = `${year}-${String(index+1).padStart(2,'0')}`;
    const inSelectedRange = key >= from.slice(0,7) && key <= to.slice(0,7);
    const monthSubs = inSelectedRange ? subs.filter(s=>s.start?.slice(0,7)===key) : [];
    return {month, subscriptions:monthSubs.length, revenue:monthSubs.reduce((sum,s)=>sum+Number(data.plans.find(p=>p.name===s.plan)?.price||0),0)};
  });
  const statusColors = ['#7656d6','#35b897','#f2a64a','#e66b78'];
  const subscriptionStatus = ['Ativa','Pendente','Expirada','Cancelada'].map(status=>({name:status,value:subs.filter(s=>s.status===status).length})).filter(item=>item.value>0);
  const exportCSV = () => {
    const rows = [['Relatório','Valor'],['Total utilizadores',totalUsers],['Assinaturas ativas',activeSubs],['Assinaturas expiradas',expiredSubs],['Consultorias realizadas',done],['Consultorias pendentes',pending],[],['Plano','Contratações','Receita'],...byPlan.map(r=>[r.plan,r.count,r.revenue])];
    const csv = rows.map(r=>r.join(',')).join('\n');
    const blob = new Blob([csv],{type:'text/csv;charset=utf-8;'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='relatorio-alura.csv'; a.click();
  };
  const exportPDF = () => { window.print(); };
  return <PageShell title="Relatórios" action={<div className="head-actions"><button className="btn ghost" onClick={exportCSV}>Exportar Excel</button><button className="primary-btn compact" onClick={exportPDF}>Exportar PDF</button></div>}>
    <div className="filters-row"><Field label="De"><input type="date" value={from} onChange={e=>setFrom(e.target.value)}/></Field><Field label="Até"><input type="date" value={to} onChange={e=>setTo(e.target.value)}/></Field></div>
    <section className="metric-grid report-grid">
      <article className="metric-card"><div className="metric-top"><span>Utilizadores no período</span><i className="metric-icon violet"><Users size={17}/></i></div><div className="metric-value">{usersInRange}</div><div className="metric-delta"><span>{totalUsers} no total</span></div></article>
      <article className="metric-card"><div className="metric-top"><span>Assinaturas ativas</span><i className="metric-icon green"><CreditCard size={17}/></i></div><div className="metric-value">{activeSubs}</div><div className="metric-delta"><span>{subs.length} no período</span></div></article>
      <article className="metric-card"><div className="metric-top"><span>Receita estimada</span><i className="metric-icon orange"><Wallet size={17}/></i></div><div className="metric-value">{fmtKz(rangeRevenue)}</div><div className="metric-delta"><span>Com base nas assinaturas</span></div></article>
      <article className="metric-card"><div className="metric-top"><span>Consultorias concluídas</span><i className="metric-icon blue"><Briefcase size={17}/></i></div><div className="metric-value">{done}</div><div className="metric-delta"><span>{pending} em andamento</span></div></article>
    </section>
    <section className="reports-charts">
      <article className="panel report-chart-panel report-trend"><div className="panel-heading"><div><h2>Receita e assinaturas</h2><p>Tendência mensal no ano de {year}</p></div></div><div className="report-chart"><ResponsiveContainer width="100%" height="100%"><LineChart data={monthly} margin={{top:12,right:18,left:6,bottom:0}}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)"/><XAxis dataKey="month" tickLine={false} axisLine={false} tick={{fill:'var(--muted)',fontSize:11}}/><YAxis yAxisId="left" tickLine={false} axisLine={false} tick={{fill:'var(--muted)',fontSize:11}} width={34}/><YAxis yAxisId="right" orientation="right" tickLine={false} axisLine={false} tick={{fill:'var(--muted)',fontSize:10}} width={54} tickFormatter={v=>`${Math.round(v/1000)}k`}/><Tooltip formatter={(value,name)=>name==='Receita'?fmtKz(value):value} contentStyle={{background:'var(--surface)',borderColor:'var(--border)',borderRadius:10}}/><Line yAxisId="right" type="monotone" dataKey="revenue" name="Receita" stroke="#7656d6" strokeWidth={3} dot={{r:3,fill:'#7656d6'}} activeDot={{r:5}}/><Line yAxisId="left" type="monotone" dataKey="subscriptions" name="Assinaturas" stroke="#35b897" strokeWidth={3} dot={{r:3,fill:'#35b897'}} activeDot={{r:5}}/></LineChart></ResponsiveContainer></div><div className="chart-keys"><span><i className="key-purple"/> Receita</span><span><i className="key-green"/> Assinaturas</span></div></article>
      <article className="panel report-chart-panel report-status"><div className="panel-heading"><div><h2>Estado das assinaturas</h2><p>Distribuição no período selecionado</p></div></div><div className="report-donut-area"><div className="report-donut"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={subscriptionStatus} dataKey="value" nameKey="name" innerRadius="67%" outerRadius="92%" paddingAngle={4} stroke="none">{subscriptionStatus.map((entry,index)=><Cell key={entry.name} fill={statusColors[index]}/>)}</Pie><Tooltip contentStyle={{background:'var(--surface)',borderColor:'var(--border)',borderRadius:10}}/></PieChart></ResponsiveContainer><div className="report-donut-total"><b>{subs.length}</b><small>total</small></div></div><div className="report-legend">{subscriptionStatus.map((item,index)=><div key={item.name}><span><i style={{background:statusColors[index]}}/>{item.name}</span><b>{item.value}</b></div>)}</div></div></article>
      <article className="panel report-chart-panel report-plans"><div className="panel-heading"><div><h2>Receita por plano</h2><p>Estimativa baseada nas assinaturas do período</p></div></div><div className="report-chart bar-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={byPlan} layout="vertical" margin={{top:4,right:24,left:12,bottom:0}}><CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--border)"/><XAxis type="number" tickLine={false} axisLine={false} tick={{fill:'var(--muted)',fontSize:11}} tickFormatter={v=>`${Math.round(v/1000)}k`}/><YAxis type="category" dataKey="plan" tickLine={false} axisLine={false} tick={{fill:'var(--muted)',fontSize:12}} width={90}/><Tooltip formatter={value=>fmtKz(value)} contentStyle={{background:'var(--surface)',borderColor:'var(--border)',borderRadius:10}}/><Bar dataKey="revenue" name="Receita" fill="#7656d6" radius={[0,8,8,0]} barSize={24}/></BarChart></ResponsiveContainer></div></article>
    </section>
    <section className="panel table-panel"><div className="panel-heading"><div><h2>Detalhe por plano</h2><p>Contratações e receita estimada</p></div></div><div className="table-wrap"><table><thead><tr><th>PLANO</th><th>CONTRATAÇÕES</th><th>RECEITA</th></tr></thead><tbody>{byPlan.map(r=><tr key={r.plan}><td><b>{r.plan}</b></td><td>{r.count}</td><td>{fmtKz(r.revenue)}</td></tr>)}</tbody></table></div></section>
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

const CARD_SETTINGS_KEY = 'alura-admin-card-settings-v1';
const defaultCardSettings = { title: 'ALURA PAY', holder: 'NOME DO TITULAR', number: '4242 4242 4242 2048', expiry: '12/29', cvv: '123', color: '#321a50', textColor: '#ffffff' };
function getCardSettings() {
  try { const saved = JSON.parse(localStorage.getItem(CARD_SETTINGS_KEY) || '{}'); const {image, subtitle, balance, ...custom} = saved; return { ...defaultCardSettings, ...custom }; }
  catch { return defaultCardSettings; }
}
function AdminWalletCard({card, side='front'}) {
  const style = {'--card-color':card.color,'--card-ink':card.textColor};
  return <article className={`admin-wallet-card ${side==='back'?'back':''}`} style={style}>
    {side==='front' ? <>
      <div className="wallet-card-top"><span className="wallet-card-kind">DÉBITO</span><Wifi className="wallet-card-contactless" size={25}/></div>
      <span className="wallet-card-chip"><i/><i/><i/><i/></span>
      <div className="wallet-card-front-bottom"><div className="wallet-card-details"><span>{card.number}</span><div><b>{card.holder}</b><small>VALIDADE {card.expiry}</small></div></div><img className="wallet-card-logo" src="/logo-alura.png" alt="Alura Pay"/><span className="wallet-card-network">VISA</span></div>
    </> : <>
      <div className="wallet-card-stripe"/><div className="wallet-card-back-info"><div className="wallet-card-signature"><small>ASSINATURA DO TITULAR</small><span>{card.holder}</span></div><div className="wallet-card-cvv"><small>CVV</small><b>{card.cvv}</b></div></div>
      <div className="wallet-card-back-bottom"><img className="wallet-card-logo" src="/logo-alura.png" alt="Alura Pay"/><span>Cartão de pagamento</span></div>
    </>}
  </article>;
}
function SettingsPage() {
  const [card, setCard] = useState(getCardSettings);
  const [toast, setToast] = useState('');
  const update = (key, value) => setCard(prev => ({...prev, [key]:value}));
  const updateDigits = (key, value, max) => update(key, value.replace(/\D/g, '').slice(0, max));
  const formatCardNumber = value => value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const formatExpiry = value => { const digits = value.replace(/\D/g, '').slice(0, 4); return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits; };
  const save = (e) => { e.preventDefault(); localStorage.setItem(CARD_SETTINGS_KEY, JSON.stringify(card)); setToast('Configurações guardadas.'); setTimeout(()=>setToast(''),2200); };
  return <PageShell title="Configurações">
    <p className="settings-intro">Personaliza o cartão apresentado no início da dashboard.</p>
    <div className="settings-layout"><form className="panel card-settings-form" onSubmit={save}>
      <h2>Personalizar cartão</h2>
      <Field label="Nome no cartão"><input value={card.title} maxLength="28" onChange={e=>update('title',e.target.value)}/></Field>
      <Field label="Titular"><input value={card.holder} maxLength="28" onChange={e=>update('holder',e.target.value)}/></Field>
      <Field label="Número"><input inputMode="numeric" value={card.number} maxLength="19" onChange={e=>update('number',formatCardNumber(e.target.value))}/></Field>
      <div className="card-fields-row"><Field label="Validade"><input inputMode="numeric" placeholder="MM/AA" value={card.expiry} maxLength="5" onChange={e=>update('expiry',formatExpiry(e.target.value))}/></Field><Field label="CVV"><input inputMode="numeric" value={card.cvv} maxLength="4" onChange={e=>updateDigits('cvv',e.target.value,4)}/></Field></div>
      <Field label="Cor do cartão"><div className="color-control"><input type="color" value={card.color} onChange={e=>update('color',e.target.value)}/><span>{card.color}</span></div></Field>
      <Field label="Cor do texto"><div className="color-control"><input type="color" value={card.textColor} onChange={e=>update('textColor',e.target.value)}/><span>{card.textColor}</span></div></Field>
      <button className="primary-btn compact" type="submit">Guardar alterações</button>
    </form><section className="settings-preview"><h2>Pré-visualização · frente e verso</h2><AdminWalletCard card={card}/><AdminWalletCard card={card} side="back"/></section></div>
    {toast&&<SuccessNotice message={toast}/>}
  </PageShell>;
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
    {toast && <SuccessNotice message={toast}/>}
  </div>;
}

function IconBtn({children,title,onClick,danger}){return <button className={`icon-action ${danger?'danger':''}`} title={title} aria-label={title} onClick={onClick}>{children}</button>}
