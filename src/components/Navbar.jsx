import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Sparkles, LayoutGrid, UserRound } from 'lucide-react'
import { getUser } from '../lib/auth'
export default function Navbar() {
  const location = useLocation(), navigate = useNavigate(), user = getUser()
  const goTemplates = () => { if(location.pathname !== '/') navigate('/'); window.setTimeout(()=>document.getElementById('templates')?.scrollIntoView({behavior:'smooth'}),80) }
  return <header className="topbar"><Link to="/" className="brand"><span className="brand-mark"><Sparkles size={17}/></span><span>Invite<span className="brand-light">Studio</span></span></Link><nav><button className="nav-text-button" onClick={goTemplates}>Templates</button><span className="nav-pill"><LayoutGrid size={14}/> 20 designs</span>{user?<Link className="nav-account" to="/dashboard"><UserRound size={15}/> Akun</Link>:<Link className="nav-account" to="/auth"><UserRound size={15}/> Login</Link>}</nav></header>
}
