import { useMemo, useState } from 'react'
import { Search, Sparkles, ArrowRight, WandSparkles, Play, UserRound } from 'lucide-react'
import { templates } from '../data/templates'
import ThemeGallery from '../components/ThemeGallery'
import TemplateCard from '../components/TemplateCard'
import { Link } from 'react-router-dom'
import { getUser } from '../lib/auth'
export default function Home() {
  const [query,setQuery] = useState('')
  const [category,setCategory] = useState('Semua')
  const categories = ['Semua',...new Set(templates.map(t=>t.category))]
  const filtered = useMemo(()=>templates.filter(t=>(category==='Semua'||t.category===category)&&`${t.name} ${t.category}`.toLowerCase().includes(query.toLowerCase())),[query,category])
  return <main className="home">
    <section className="hero-banner"><div className="hero-copy"><span className="eyebrow"><Sparkles size={14}/> DIGITAL INVITATION STUDIO</span><h1>Make every<br/><em>moment</em> memorable.</h1><p>Temukan desain undangan digital yang tepat untuk momen istimewa Anda. Pilih tema, lihat preview, dan mulai personalisasi.</p><div className="hero-actions"><button className="primary-link home-scroll-button" onClick={()=>document.getElementById("templates")?.scrollIntoView({behavior:"smooth"})}>Jelajahi 20 template <ArrowRight size={16}/></button><Link className="secondary-link" to={getUser()?"/dashboard":"/auth"}><UserRound size={15}/> Get Started</Link></div></div><div className="hero-art"><div className="floating-card card-back">SAVE THE DATE<br/><b>24 · 01 · 27</b></div><div className="floating-card card-front"><span>THE WEDDING OF</span><strong>Alexandra<br/><i>&</i> Michael</strong><small>JANUARY 24, 2027</small></div><div className="hero-orbit">✳</div></div></section>
    <section id="templates" className="catalog"><div className="catalog-heading"><div><span className="eyebrow">THE COLLECTION</span><h2>Choose your invitation</h2><p>20 tema dengan karakter visual berbeda. Semua preview bisa dilihat tanpa login.</p></div><div className="template-count">20 <small>DESIGNS</small></div></div>
      <div className="filters"><div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari template..."/></div><div className="category-pills">{categories.map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div></div>
      <div className="template-grid">{filtered.map(item=><TemplateCard key={item.id} item={item}/>)}</div>
      {filtered.length===0&&<p className="empty-state">Template tidak ditemukan. Coba kata kunci lain.</p>}
    </section>
    <ThemeGallery/>
    <section className="bottom-cta"><WandSparkles size={22}/><div><h3>Your moment, your story.</h3><p>Preview gratis. Daftar atau login untuk mulai personalisasi, menyimpan, dan menerbitkan undangan.</p></div><Link to={getUser()?"/dashboard":"/auth"} className="cta-get-started">Get Started <ArrowRight size={15}/></Link></section>
    <footer className="site-footer">© 2026 InviteStudio · Digital Invitation Generator</footer>
  </main>
}
