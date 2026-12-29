import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import InvitationRenderer from '../components/InvitationRenderer'
import { sb } from '../lib/supabase'
import '../styles/preview.css'
export default function Published() {
  const { pid } = useParams(), [inv, setInv] = useState()
  useEffect(() => { if (!sb) return setInv(null); sb.rpc('get_invitation', { p_id: pid }).then(r => setInv(r.data?.[0] || null)) }, [pid])
  if (inv === undefined) return <main className="not-found"><p>Memuat undangan…</p></main>
  if (!inv) return <main className="not-found"><h2>Undangan tidak bisa dibuka</h2><p>Cek link atau koneksi internet, lalu coba lagi.</p></main>
  return <div className="public-invite"><InvitationRenderer id={inv.template_id} data={inv.data} invitationId={pid} previewMode/></div>
}
