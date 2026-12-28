import { ArrowUpRight, Eye } from 'lucide-react'
import { Link } from 'react-router-dom'
export default function TemplateCard({ item }) {
  return <Link className={`template-card mini-${item.id}`} to={`/preview/${item.id}`}>
    <div className={`card-art theme-${item.slug}`}>
      <span className="art-kicker">{item.category}</span>
      <div className="art-center"><span className="art-ornament">✳</span><strong>{item.name}</strong><small>{item.tagline}</small></div>
      <span className="art-number">{String(item.id).padStart(2,'0')}</span>
      <span className="art-open"><Eye size={15}/> Preview</span>
    </div>
    <div className="card-meta"><div><strong>{item.name}</strong><small>{item.palette}</small></div><ArrowUpRight size={18}/></div>
  </Link>
}
