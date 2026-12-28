import { Link, useLocation } from 'react-router-dom'
import { Sparkles, LayoutGrid } from 'lucide-react'
export default function Navbar() {
  const location = useLocation()
  return <header className="topbar">
    <Link to="/" className="brand"><span className="brand-mark"><Sparkles size={17}/></span><span>Invite<span className="brand-light">Studio</span></span></Link>
    <nav><a href="#templates" onClick={e=>{if(location.pathname!=='/') window.location.href='/#templates'}}>Templates</a><span className="nav-pill"><LayoutGrid size={14}/> 20 designs</span></nav>
  </header>
}
