import { useMemo, useState } from 'react'
import {
  Activity, Bell, Cable, ChevronDown, CircleHelp, CreditCard, Gauge,
  LayoutDashboard, LogOut, Mail, Menu, MessageSquare, Plus, Search,
  Settings, ShieldCheck, SlidersHorizontal, Users, UserCog, X, CalendarDays,
  MoreHorizontal, Eye, Pencil, Trash2, Server, CheckCircle2, Clock3
} from 'lucide-react'

type Account = { id: number; name: string; username: string; email: string; role: string; status: 'Ativo' | 'Pendente' | 'Expirado'; expires: string; createdBy: string }
const initialAccounts: Account[] = [
  { id: 1, name: 'Conta demonstração', username: 'demo_user', email: 'demo@exemplo.com', role: 'Usuário', status: 'Ativo', expires: '30/01/2027', createdBy: 'Administrador' },
  { id: 2, name: 'Revenda demonstração', username: 'revenda_demo', email: 'revenda@exemplo.com', role: 'Revendedor', status: 'Pendente', expires: '05/01/2027', createdBy: 'Administrador' },
  { id: 3, name: 'Teste demonstração', username: 'teste_demo', email: 'teste@exemplo.com', role: 'Teste', status: 'Expirado', expires: '20/12/2026', createdBy: 'Administrador' },
]
const nav = [
  { title: 'Visão geral', items: [{ label: 'Dashboard', icon: LayoutDashboard }] },
  { title: 'GERENCIAMENTO', items: [{ label: 'Administradores', icon: ShieldCheck }, { label: 'Revendedores', icon: UserCog }, { label: 'Subrevendedores', icon: Users }, { label: 'Usuários', icon: Users }, { label: 'Testes', icon: Clock3 }] },
  { title: 'CONFIGURAÇÕES', items: [{ label: 'Perfis', icon: SlidersHorizontal }, { label: 'Servidores CSP', icon: Server }, { label: 'Pagamentos', icon: CreditCard }, { label: 'E-mail', icon: Mail }, { label: 'SMS', icon: MessageSquare }, { label: 'Atividade e logs', icon: Activity }] },
]
function App() {
  const [active, setActive] = useState('Dashboard')
  const [accounts, setAccounts] = useState(initialAccounts)
  const [query, setQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [form, setForm] = useState({ name: '', username: '', email: '', role: 'Usuário', expires: '' })
  const filtered = useMemo(() => accounts.filter(a => [a.name, a.username, a.email, a.role].join(' ').toLowerCase().includes(query.toLowerCase())), [accounts, query])
  const addAccount = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.username.trim()) return
    setAccounts(prev => [{ id: Date.now(), ...form, status: 'Ativo', expires: form.expires || '—', createdBy: 'Administrador' }, ...prev])
    setForm({ name: '', username: '', email: '', role: 'Usuário', expires: '' })
    setShowForm(false)
  }
  return <div className="shell">
    <aside className={mobileOpen ? 'sidebar open' : 'sidebar'}>
      <div className="brand"><div className="brand-mark">W</div><div><strong>W3BR <span>3.0</span></strong><small>PAINEL ADMINISTRATIVO</small></div><button className="mobile-close" onClick={() => setMobileOpen(false)}><X size={19}/></button></div>
      <div className="workspace"><div className="workspace-avatar">A</div><div><b>Administrador</b><small>Plano principal</small></div><ChevronDown size={15}/></div>
      <nav>{nav.map(group => <section key={group.title}><p className="nav-title">{group.title}</p>{group.items.map(item => <button key={item.label} className={'nav-item ' + (active === item.label ? 'selected' : '')} onClick={() => {setActive(item.label); setMobileOpen(false)}}><item.icon size={18}/><span>{item.label}</span>{item.label === 'Atividade e logs' && <i className="nav-dot"/>}</button>)}</section>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><CircleHelp size={18}/><div><b>Precisa de ajuda?</b><small>Acesse nossa central de suporte.</small></div></div><button className="nav-item"><Settings size={18}/>Configurações gerais</button><button className="nav-item"><LogOut size={18}/>Sair do painel</button><div className="version">W3BR 3.0 · Versão inicial</div></div>
    </aside>
    {mobileOpen && <button aria-label="Fechar menu" className="scrim" onClick={() => setMobileOpen(false)}/>}
    <main className="main">
      <header className="topbar"><div className="top-left"><button className="icon-btn menu-btn" onClick={() => setMobileOpen(true)}><Menu size={20}/></button><div className="crumb">Painel <span>/</span> <b>{active}</b></div></div><div className="top-actions"><button className="icon-btn"><Bell size={18}/><i/></button><div className="top-user"><div className="avatar">A</div><div><b>Administrador</b><small>Super acesso</small></div><ChevronDown size={15}/></div></div></header>
      <div className="content">
        <div className="welcome"><div><div className="eyebrow"><span className="live-dot"/> SISTEMA OPERACIONAL</div><h1>{active === 'Dashboard' ? 'Visão geral' : active}</h1><p>Acompanhe e gerencie sua operação em um só lugar.</p></div><div className="welcome-date"><CalendarDays size={16}/> 26 de dezembro de 2026</div></div>
        <div className="stats">
          <Stat icon={<Users/>} label="Contas cadastradas" value={String(accounts.length).padStart(2,'0')} note="Contas nesta demonstração" tone="blue"/>
          <Stat icon={<CheckCircle2/>} label="Contas ativas" value={String(accounts.filter(a=>a.status==='Ativo').length).padStart(2,'0')} note="Status ativo" tone="green"/>
          <Stat icon={<Clock3/>} label="Pendentes" value={String(accounts.filter(a=>a.status==='Pendente').length).padStart(2,'0')} note="Aguardando ativação" tone="amber"/>
          <Stat icon={<Activity/>} label="Servidores conectados" value="—" note="Integração ainda não configurada" tone="purple"/>
        </div>
        <section className="panel">
          <div className="panel-head"><div><h2>Gerenciamento de contas</h2><p>Consulte e organize usuários, revendedores e testes.</p></div><button className="primary-btn" onClick={() => setShowForm(true)}><Plus size={17}/> Adicionar conta</button></div>
          <div className="filters"><div className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar por nome, usuário ou e-mail..."/></div><button className="filter-btn"><SlidersHorizontal size={16}/> Filtros</button><button className="filter-btn export-btn">Exportar</button></div>
          <div className="table-wrap"><table><thead><tr><th>CONTA</th><th>USUÁRIO</th><th>PERFIL</th><th>CRIADO POR</th><th>VENCIMENTO</th><th>STATUS</th><th></th></tr></thead><tbody>{filtered.map(a=><tr key={a.id}><td><div className="account-cell"><div className="account-avatar">{a.name.slice(0,1).toUpperCase()}</div><div><b>{a.name}</b><small>{a.email || 'E-mail não informado'}</small></div></div></td><td className="mono">{a.username}</td><td><span className="role">{a.role}</span></td><td>{a.createdBy}</td><td>{a.expires}</td><td><span className={'status '+a.status.toLowerCase()}><i/>{a.status}</span></td><td><button className="more-btn" title="Opções"><MoreHorizontal size={19}/></button></td></tr>)}</tbody></table>{filtered.length===0 && <div className="empty">Nenhuma conta encontrada para esta busca.</div>}</div>
          <div className="table-foot"><span>Exibindo <b>{filtered.length}</b> de <b>{accounts.length}</b> contas</span><div className="pagination"><button disabled>Anterior</button><button className="page-current">1</button><button disabled>Próxima</button></div></div>
        </section>
        <div className="notice"><ShieldCheck size={18}/><div><b>Ambiente de demonstração</b><span>Os registros exibidos são exemplos locais. Login real, banco de dados, permissões e integrações precisam ser configurados antes de usar em produção.</span></div></div>
        <footer>© 2026 SERVIDOR CARDSAT TV. Todos Os Direitos Reservados de w3br . <span>W3BR 3.0</span></footer>
      </div>
    </main>
    {showForm && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowForm(false)}}><form className="modal" onSubmit={addAccount}><div className="modal-head"><div><h2>Adicionar conta</h2><p>Preencha os dados básicos para cadastrar uma conta.</p></div><button type="button" className="icon-btn" onClick={()=>setShowForm(false)}><X size={19}/></button></div><label>Nome completo<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Nome da conta"/></label><label>Nome de usuário<input required value={form.username} onChange={e=>setForm({...form,username:e.target.value})} placeholder="usuario"/></label><label>E-mail<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="email@exemplo.com"/></label><div className="form-row"><label>Perfil<select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}><option>Usuário</option><option>Revendedor</option><option>Subrevendedor</option><option>Teste</option></select></label><label>Vencimento<input type="date" value={form.expires} onChange={e=>setForm({...form,expires:e.target.value})}/></label></div><div className="modal-actions"><button type="button" className="filter-btn" onClick={()=>setShowForm(false)}>Cancelar</button><button className="primary-btn" type="submit"><Plus size={16}/> Criar conta</button></div></form></div>}
  </div>
}
function Stat({icon,label,value,note,tone}:{icon:React.ReactNode;label:string;value:string;note:string;tone:string}) {
  return <div className="stat-card"><div className={'stat-icon '+tone}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></div>
}
export default App