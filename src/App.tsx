import { useMemo, useState } from 'react'
import {
  Activity, Bell, CalendarDays, CheckCircle2, ChevronDown, CircleHelp,
  Clock3, CreditCard, Eye, EyeOff, LayoutDashboard, LockKeyhole, LogOut,
  Mail, Menu, MessageSquare, MoreHorizontal, Plus, Search, Server,
  Settings, ShieldCheck, SlidersHorizontal, Users, UserCog, X
} from 'lucide-react'

type Account = { id: number; name: string; username: string; email: string; role: string; status: 'Ativo' | 'Pendente' | 'Expirado'; expires: string; createdBy: string }
const initialAccounts: Account[] = [
  { id: 1, name: 'Conta demonstração', username: 'demo_user', email: 'demo@exemplo.com', role: 'Usuário', status: 'Ativo', expires: '30/01/2027', createdBy: 'Administrador' },
  { id: 2, name: 'Revenda demonstração', username: 'revenda_demo', email: 'revenda@exemplo.com', role: 'Revendedor', status: 'Pendente', expires: '05/01/2027', createdBy: 'Administrador' },
  { id: 3, name: 'Teste demonstração', username: 'teste_demo', email: 'teste@exemplo.com', role: 'Teste', status: 'Expirado', expires: '20/12/2026', createdBy: 'Administrador' },
]
const nav = [
  { title: 'MENU PRINCIPAL', items: [{ label: 'Dashboard', icon: LayoutDashboard }] },
  { title: 'GERENCIAMENTO', items: [{ label: 'Administradores', icon: ShieldCheck }, { label: 'Revendedores', icon: UserCog }, { label: 'Subrevendedores', icon: Users }, { label: 'Usuários', icon: Users }, { label: 'Testes', icon: Clock3 }] },
  { title: 'SISTEMA', items: [{ label: 'Perfis e permissões', icon: SlidersHorizontal }, { label: 'Servidores CSP', icon: Server }, { label: 'Pagamentos', icon: CreditCard }, { label: 'E-mail e SMS', icon: Mail }, { label: 'Atividade e logs', icon: Activity }, { label: 'Configurações', icon: Settings }] },
]
function App() {
  const [logged, setLogged] = useState(false)
  const [loginUser, setLoginUser] = useState('')
  const [loginPass, setLoginPass] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [active, setActive] = useState('Dashboard')
  const [accounts, setAccounts] = useState(initialAccounts)
  const [query, setQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [form, setForm] = useState({ name: '', username: '', email: '', role: 'Usuário', expires: '' })
  const filtered = useMemo(() => accounts.filter(a => [a.name, a.username, a.email, a.role].join(' ').toLowerCase().includes(query.toLowerCase())), [accounts, query])
  const enterDemo = (e: React.FormEvent) => {
    e.preventDefault()
    if (!loginUser.trim() || !loginPass.trim()) { setLoginError('Informe seu usuário e sua senha para continuar.'); return }
    setLoginError('Este é apenas o modo de prévia visual. Conecte a autenticação segura para validar as credenciais do administrador.')
  }
  const addAccount = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.username.trim()) return
    setAccounts(prev => [{ id: Date.now(), ...form, status: 'Ativo', expires: form.expires || '—', createdBy: 'Administrador' }, ...prev])
    setForm({ name: '', username: '', email: '', role: 'Usuário', expires: '' }); setShowForm(false)
  }
  if (!logged) return <div className="login-page">
    <div className="login-glow glow-one"/><div className="login-glow glow-two"/>
    <div className="login-layout">
      <section className="login-showcase">
        <div className="login-brand"><div className="brand-mark">W</div><div><strong>W3BR <span>3.0</span></strong><small>PAINEL DE CONTROLE</small></div></div>
        <div className="showcase-copy"><div className="eyebrow"><span className="live-dot"/> CONTROLE TOTAL DA SUA OPERAÇÃO</div><h1>Gestão inteligente.<br/><em>Controle completo.</em></h1><p>Uma plataforma centralizada para administrar revendedores, usuários, acessos e toda a sua estrutura.</p>
          <div className="feature-list"><div><span><ShieldCheck/></span><div><b>Segurança e controle</b><small>Gerencie níveis de acesso e permissões.</small></div></div><div><span><Users/></span><div><b>Gestão simplificada</b><small>Organize sua rede em um só painel.</small></div></div><div><span><Activity/></span><div><b>Visão em tempo real</b><small>Acompanhe os indicadores da operação.</small></div></div></div>
        </div>
        <div className="showcase-footer"><span>© 2026 W3BR 3.0</span><span>PLATAFORMA ADMINISTRATIVA</span></div>
      </section>
      <section className="login-side"><form className="login-card" onSubmit={enterDemo}>
        <div className="login-icon"><LockKeyhole size={23}/></div><div className="login-welcome">SEJA BEM-VINDO</div><h2>Acesse sua conta</h2><p className="login-subtitle">Entre com suas credenciais de administrador.</p>
        <label className="login-label">Usuário administrador<div className="login-input"><Users size={17}/><input autoComplete="username" value={loginUser} onChange={e=>{setLoginUser(e.target.value);setLoginError('')}} placeholder="Digite seu usuário"/></div></label>
        <label className="login-label">Senha<div className="login-input"><LockKeyhole size={17}/><input autoComplete="current-password" type={showPass?'text':'password'} value={loginPass} onChange={e=>{setLoginPass(e.target.value);setLoginError('')}} placeholder="Digite sua senha"/><button type="button" aria-label="Mostrar ou ocultar senha" onClick={()=>setShowPass(!showPass)}>{showPass?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label>
        <div className="login-options"><label className="remember"><input type="checkbox"/> Manter conectado</label><span>ACESSO ADMINISTRATIVO</span></div>
        {loginError && <div className="login-error">{loginError}</div>}
        <button className="login-submit" type="submit">Entrar no painel <span>→</span></button>
        <div className="login-security"><ShieldCheck size={15}/> Área restrita a usuários autorizados</div>
      </form><div className="login-bottom">© 2026 SERVIDOR CARDSAT TV. Todos Os Direitos Reservados de w3br .</div></section>
    </div>
  </div>
  return <div className="shell">
    <aside className={mobileOpen ? 'sidebar open' : 'sidebar'}>
      <div className="brand"><div className="brand-mark">W</div><div><strong>W3BR <span>3.0</span></strong><small>PAINEL ADMINISTRATIVO</small></div><button className="mobile-close" onClick={() => setMobileOpen(false)}><X size={19}/></button></div>
      <div className="workspace"><div className="workspace-avatar">A</div><div><b>Administrador</b><small>Conta principal</small></div><ChevronDown size={15}/></div>
      <nav>{nav.map(group => <section key={group.title}><p className="nav-title">{group.title}</p>{group.items.map(item => <button key={item.label} className={'nav-item ' + (active === item.label ? 'selected' : '')} onClick={() => {setActive(item.label);setMobileOpen(false)}}><item.icon size={18}/><span>{item.label}</span></button>)}</section>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><CircleHelp size={18}/><div><b>Precisa de ajuda?</b><small>Acesse nossa central de suporte.</small></div></div><button className="nav-item" onClick={()=>setLogged(false)}><LogOut size={18}/>Sair do painel</button><div className="version">W3BR 3.0 · Prévia visual</div></div>
    </aside>
    {mobileOpen && <button aria-label="Fechar menu" className="scrim" onClick={() => setMobileOpen(false)}/>}
    <main className="main">
      <header className="topbar"><div className="top-left"><button className="icon-btn menu-btn" onClick={() => setMobileOpen(true)}><Menu size={20}/></button><div className="crumb">Painel <span>/</span> <b>{active}</b></div></div><div className="top-actions"><button className="icon-btn"><Bell size={18}/><i/></button><div className="top-user"><div className="avatar">A</div><div><b>Administrador</b><small>Perfil administrativo</small></div><ChevronDown size={15}/></div></div></header>
      <div className="content">
        <div className="welcome"><div><div className="eyebrow"><span className="live-dot"/> PAINEL ADMINISTRATIVO</div><h1>{active === 'Dashboard' ? 'Visão geral' : active}</h1><p>Bem-vindo ao seu centro de controle. Gerencie sua operação com facilidade.</p></div><div className="welcome-date"><CalendarDays size={16}/> 26 de dezembro de 2026</div></div>
        <div className="stats">
          <Stat icon={<Users/>} label="Contas cadastradas" value={String(accounts.length).padStart(2,'0')} note="Registros de demonstração" tone="blue"/>
          <Stat icon={<CheckCircle2/>} label="Contas ativas" value={String(accounts.filter(a=>a.status==='Ativo').length).padStart(2,'0')} note="Status ativo" tone="green"/>
          <Stat icon={<Clock3/>} label="Pendentes" value={String(accounts.filter(a=>a.status==='Pendente').length).padStart(2,'0')} note="Aguardando ativação" tone="amber"/>
          <Stat icon={<Server/>} label="Servidores conectados" value="—" note="Integração não configurada" tone="purple"/>
        </div>
        <section className="panel"><div className="panel-head"><div><h2>Gerenciamento de contas</h2><p>Consulte e organize usuários, revendedores e testes.</p></div><button className="primary-btn" onClick={() => setShowForm(true)}><Plus size={17}/> Adicionar conta</button></div>
          <div className="filters"><div className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar por nome, usuário ou e-mail..."/></div><button className="filter-btn"><SlidersHorizontal size={16}/> Filtros</button></div>
          <div className="table-wrap"><table><thead><tr><th>CONTA</th><th>USUÁRIO</th><th>PERFIL</th><th>CRIADO POR</th><th>VENCIMENTO</th><th>STATUS</th><th/></tr></thead><tbody>{filtered.map(a=><tr key={a.id}><td><div className="account-cell"><div className="account-avatar">{a.name.slice(0,1).toUpperCase()}</div><div><b>{a.name}</b><small>{a.email || 'E-mail não informado'}</small></div></div></td><td className="mono">{a.username}</td><td><span className="role">{a.role}</span></td><td>{a.createdBy}</td><td>{a.expires}</td><td><span className={'status '+a.status.toLowerCase()}><i/>{a.status}</span></td><td><button className="more-btn" title="Opções"><MoreHorizontal size={19}/></button></td></tr>)}</tbody></table>{filtered.length===0 && <div className="empty">Nenhuma conta encontrada.</div>}</div>
          <div className="table-foot"><span>Exibindo <b>{filtered.length}</b> de <b>{accounts.length}</b> contas</span><div className="pagination"><button disabled>Anterior</button><button className="page-current">1</button><button disabled>Próxima</button></div></div>
        </section>
        <div className="notice"><ShieldCheck size={18}/><div><b>Prévia visual — autenticação não conectada</b><span>Os registros são exemplos locais. Para liberar o acesso real do administrador, precisamos conectar autenticação segura e banco de dados.</span></div></div>
        <footer>© 2026 SERVIDOR CARDSAT TV. Todos Os Direitos Reservados de w3br . <span>W3BR 3.0</span></footer>
      </div>
    </main>
    {showForm && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowForm(false)}}><form className="modal" onSubmit={addAccount}><div className="modal-head"><div><h2>Adicionar conta</h2><p>Preencha os dados básicos para cadastrar uma conta.</p></div><button type="button" className="icon-btn" onClick={()=>setShowForm(false)}><X size={19}/></button></div><label>Nome completo<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Nome da conta"/></label><label>Nome de usuário<input required value={form.username} onChange={e=>setForm({...form,username:e.target.value})} placeholder="usuario"/></label><label>E-mail<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="email@exemplo.com"/></label><div className="form-row"><label>Perfil<select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}><option>Usuário</option><option>Revendedor</option><option>Subrevendedor</option><option>Teste</option></select></label><label>Vencimento<input type="date" value={form.expires} onChange={e=>setForm({...form,expires:e.target.value})}/></label></div><div className="modal-actions"><button type="button" className="filter-btn" onClick={()=>setShowForm(false)}>Cancelar</button><button className="primary-btn" type="submit"><Plus size={16}/> Criar conta</button></div></form></div>}
  </div>
}
function Stat({icon,label,value,note,tone}:{icon:React.ReactNode;label:string;value:string;note:string;tone:string}) { return <div className="stat-card"><div className={'stat-icon '+tone}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></div> }
export default App
