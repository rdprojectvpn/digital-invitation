import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { templates } from '../data/templates'
import InvitationRenderer from '../components/InvitationRenderer'
export default function Preview() {
  const { id } = useParams()
  const item = templates.find(t=>t.id===Number(id))
  if(!item) return <div className="not-found"><h2>Template tidak ditemukan</h2><Link to="/">Kembali ke koleksi</Link></div>
  return <main className="preview-page"><div className="preview-bar"><Link to="/"><ArrowLeft size={16}/> Kembali ke semua template</Link><span>{String(item.id).padStart(2,'0')} / 20 · {item.name}</span><a href="#invite-details"><ExternalLink size={15}/> Preview</a></div><InvitationRenderer id={id}/></main>
}
