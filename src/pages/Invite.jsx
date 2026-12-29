import { useParams, useSearchParams } from 'react-router-dom'
import InvitationRenderer from '../components/InvitationRenderer'
import { readShared } from '../lib/share'
import '../styles/preview.css'
export default function Invite() {
  const { id } = useParams(), [q] = useSearchParams(), data = readShared(q.get('d'))
  if (!data) return <main className="not-found"><h2>Link undangan tidak lengkap</h2><p>Minta pengirim menyalin ulang link-nya.</p></main>
  return <div className="public-invite"><InvitationRenderer id={id} data={data} previewMode/></div>
}
