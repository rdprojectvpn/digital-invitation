import { useEffect, useState } from 'react'
import { sb } from '../lib/supabase'
export default function Account() {
  const [coins, setCoins] = useState('…'), [list, setList] = useState([])
  useEffect(() => {
    if (!sb) return
    sb.from('profiles').select('coins').maybeSingle().then(r => setCoins(r.data?.coins ?? '—'))
    sb.from('invitations').select('id,template_id,rsvps(id,name,attendance,message)').order('created_at', { ascending: false }).then(r => setList(r.data || []))
  }, [])
  if (!sb) return null
  return <section className="dashboard-list"><h2>Saldo: {coins} koin</h2>{list.map(i => <details key={i.id}>
    <summary><a href={`#/i/${i.id}`}>Undangan template {i.template_id}</a>: {i.rsvps.length} RSVP, {i.rsvps.filter(r => r.attendance === 'Hadir').length} hadir</summary>
    <ul>{i.rsvps.map(r => <li key={r.id}><b>{r.name}</b> ({r.attendance}) {r.message}</li>)}</ul></details>)}</section>
}
