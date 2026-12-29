import { useEffect, useMemo, useRef, useState } from 'react'
import { MapPin, CalendarDays, Clock3, Heart, Music2, Pause, CalendarPlus, Share2, Check, ArrowDown, Send, Sparkles, Gift, Ticket, Users, Camera, MoonStar, GraduationCap, Home, Mic2 } from 'lucide-react'
import Portrait, { heroKind } from './Portrait'
import { sb } from '../lib/supabase'
import { safeUrl } from '../lib/share'
import { Opening, Scene, useReveal } from './Premium'
import Ornaments from './Ornaments'
import { getTemplate, isWeddingId } from '../data/themes'

const sample = {
  couple: 'Alexandra & Michael', child: 'A little sunshine',
  date: 'Sabtu, 24 Januari 2027', time: '10.00 WIB – selesai',
  place: 'The Garden House, Jakarta', address: 'Jl. Contoh No. 12, Jakarta'
}

const eventCopy = {
  1: ['A day to remember','Two hearts, one beautiful beginning.'],
  2: ['The wedding day','Simple moments. A beautiful beginning.'],
  3: ['Pawiwahan','Merayakan cinta dan menyatukan dua keluarga.'],
  4: ['A garden celebration','A garden of memories, a lifetime of love.'],
  5: ['An evening of elegance','An intimate celebration under the stars.'],
  6: ['You’re invited!','Good vibes, great friends, unforgettable memories.'],
  7: ['A little party','A big day for our little star.'],
  8: ['Chapter seventeen','A new chapter deserves a beautiful celebration.'],
  9: ['The graduation','One journey ends. Another begins.'],
  10: ['A little miracle','Join us to celebrate the little one on the way.'],
  11: ['Walimatul Aqiqah','Dengan rasa syukur, kami mengundang Anda.'],
  12: ['The wedding of','In the name of love, faith, and blessings.'],
  13: ['Ramadan gathering','Gather, share, and break fast together.'],
  14: ['Annual gathering','Ideas that move us forward.'],
  15: ['Future / Forward','Connect. Discover. Build what comes next.'],
  16: ['The engagement','A promise today, a future together.'],
  17: ['Another beautiful year','Celebrating every chapter together.'],
  18: ['A new beginning','A new home is warmer when shared.'],
  19: ['With gratitude','A legacy of moments, a future of possibilities.'],
  20: ['One community. One moment.','Good people. Great energy. One gathering.']
}

function Countdown({ dateTime }) {
  const target = useMemo(() => new Date(dateTime || '2027-01-24T10:00:00+07:00').getTime(), [dateTime])
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const left = Math.max(0, target - now)
  const values = [
    ['Hari', Math.floor(left / 86400000)],
    ['Jam', Math.floor((left % 86400000) / 3600000)],
    ['Menit', Math.floor((left % 3600000) / 60000)],
    ['Detik', Math.floor((left % 60000) / 1000)]
  ]
  return <div className="countdown-grid" aria-label="Hitung mundur acara">
    {values.map(([label,value]) => <div className="countdown-unit" key={label}><strong>{String(value).padStart(2,'0')}</strong><small>{label}</small></div>)}
  </div>
}

function HeroArtwork({ id, photo, head }) {
  return <div className={`hero-artwork artwork-${id}`} aria-hidden="true">
    <div className="art-shape shape-a"/><div className="art-shape shape-b"/><div className="art-shape shape-c"/>
    <Portrait kind={heroKind(id)} src={photo} alt="Foto utama" head={head}/>
    <span className="art-caption art-caption-top">INVITESTUDIO</span>
    <span className="art-caption art-caption-bottom">A MOMENT TO REMEMBER</span>
  </div>
}

export default function InvitationDesign({ templateId, data = {}, previewMode = false, invitationId }) {
  const item = getTemplate(templateId) || getTemplate(1)
  const head = item.theme?.head
  const [opened, setOpened] = useState(false)
  const [sent, setSent] = useState(false)
  const routeQuery = window.location.hash.includes('?') ? window.location.hash.split('?')[1] : window.location.search.slice(1)
  const [guest, setGuest] = useState(new URLSearchParams(routeQuery).get('to') || 'Tamu Undangan')
  const [attendance, setAttendance] = useState('Hadir')
  const [message, setMessage] = useState('')
  const [showGallery, setShowGallery] = useState(false)
  const [copied, setCopied] = useState('')
  const [playing, setPlaying] = useState(false)
  const audio = useRef(null), root = useRef(null)
  useReveal(root, opened && getTemplate(templateId)?.premium)
  useEffect(() => { if (invitationId) sb.rpc('get_wishes', { p_id: invitationId }).then(r => r.data && setWishes(r.data)) }, [invitationId])
  const wishKey = `invitestudio-rsvp-${templateId}`
  const [wishes, setWishes] = useState(() => { if (invitationId) return []; try { return JSON.parse(localStorage.getItem(wishKey)) || [] } catch { return [] } })
  const isWedding = isWeddingId(templateId)
  const bride = data.brideName || 'Alexandra', groom = data.groomName || 'Michael'
  const title = data.title || (isWedding ? `${bride} & ${groom}` : ([7,10,11].includes(templateId) ? sample.child : item.name))
  const eventDate = data.date || sample.date
  const eventDateTime = data.dateTime || '2027-01-24T10:00:00+07:00'
  const hostName = data.hostName || ([14,15,20].includes(templateId) ? 'InviteStudio Event Team' : 'Keluarga besar')
  const hostNote = data.hostNote || 'Dengan hormat mengundang kehadiran Anda'
  const eventTime = data.time || sample.time
  const eventPlace = data.place || sample.place
  const eventAddress = data.address || sample.address
  const eventSubtitle = data.subtitle || item.tagline
  const guestName = data.guestName || guest
  const [eyebrow, tagline] = eventCopy[templateId] || ['You are invited', item.tagline]
  const mapUrl = safeUrl(data.mapUrl) || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(eventAddress)}`
  const share = async () => {
    const url = window.location.href
    if (navigator.share) {
      try { await navigator.share({ title: item.name, text: `Undangan ${title}`, url }) }
      catch { /* User may dismiss the native share sheet. */ }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(url)
      setCopied('link')
      window.setTimeout(() => setCopied(''), 2200)
    }
  }
  const layoutClass = `invite invite-${item.slug} layout-${templateId}${item.theme ? ` frame-${item.frame}` : ''}${previewMode ? ' preview-embed' : ''}`
  const info = <div className="event-details">
    <div><CalendarDays/><span><b>{eventDate}</b><small>Tanggal acara</small></span></div>
    <div><Clock3/><span><b>{eventTime}</b><small>Waktu acara</small></span></div>
    <div><MapPin/><span><b>{eventPlace}</b><small>{eventAddress}</small></span></div>
  </div>
  const rsvp = <form className="rsvp-form" onSubmit={async e => { e.preventDefault(); if (invitationId) { const {error} = await sb.from('rsvps').insert({invitation_id:invitationId,name:guest,attendance,message}); if (error) return alert('Gagal mengirim, coba lagi.') } const next=[{name:guest,attendance,message},...wishes].slice(0,30); setWishes(next); if (!invitationId) try { localStorage.setItem(wishKey, JSON.stringify(next)) } catch {} setSent(true); setMessage('') }}>
    <label>Nama Anda<input value={guest} onChange={e => setGuest(e.target.value)} required/></label>
    <label>Konfirmasi kehadiran<select value={attendance} onChange={e => setAttendance(e.target.value)}><option>Hadir</option><option>Belum bisa hadir</option></select></label>
    <label>Ucapan<textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Tuliskan doa atau ucapan..." rows="3"/></label>
    <button className="invite-button" type="submit"><Send size={15}/> Kirim konfirmasi</button>
    {sent && <p className="success"><Check size={15}/> Terima kasih, konfirmasi {invitationId ? 'sudah terkirim' : 'tersimpan di perangkat ini'}.</p>}
    {!invitationId && <small className="form-note">Pratinjau: ucapan tidak dikirim.</small>}
  </form>
  const shots = data.gallery?.length ? data.gallery : [data.photoData, '', '']
  const gallery = <div className="photo-grid">{shots.map((src,i) => <div className="photo" key={i}><Portrait src={src} kind={i===0?heroKind(templateId):i===1&&isWedding?'bride':heroKind(templateId)==='pair'?'groom':heroKind(templateId)} alt={`Galeri ${i+1}`} head={head}/></div>)}</div>
  const people = isWedding && <section className="invite-section couple-section"><h2>Kedua Mempelai</h2><div className="couple">
    {[['bride',bride,data.bridePhoto,data.brideParents||'Putri dari Bapak Hendra & Ibu Maya'],['groom',groom,data.groomPhoto,data.groomParents||'Putra dari Bapak Robert & Ibu Sinta']].map(([kind,name,src,parents]) => <figure key={kind}><div className="couple-frame"><Portrait kind={kind} src={src} alt={name} head={head}/></div><figcaption><h3>{name}</h3><p>{parents}</p></figcaption></figure>)}
  </div></section>
  const gift = data.bankAccount && <section className="invite-section gift-section"><h2>Amplop Digital</h2><p>{data.bankName} a.n. {data.bankOwner}</p><strong className="account">{data.bankAccount}</strong><button className="invite-button" onClick={async()=>{try{await navigator.clipboard.writeText(data.bankAccount);setCopied('bank')}catch{}}}>{copied==='bank'?'Nomor disalin':'Salin nomor rekening'}</button></section>
  const start = new Date(eventDateTime), stamp = d => d.toISOString().replace(/[-:]|\.\d{3}/g,'')
  const calendarUrl = !isNaN(start) && `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${stamp(start)}/${stamp(new Date(+start+7200000))}&location=${encodeURIComponent(eventAddress)}`
  const toggleMusic = () => { const a=audio.current; if(!a) return; if(a.paused) a.play().catch(()=>{}); else a.pause() }
  const intro = <section className="invite-section intro-section"><span className="section-label">{templateId >= 11 && templateId <= 13 ? 'بِسْمِ اللَّهِ' : 'A note from us'}</span><h2>{templateId===14||templateId===15||templateId===20 ? 'Be part of the experience' : templateId===9 ? 'A milestone worth celebrating' : 'Dengan penuh kebahagiaan'}</h2><p>{templateId===14||templateId===15||templateId===20 ? 'Kami mengundang Anda untuk bergabung dalam sebuah acara penuh ide, inspirasi, koneksi, dan pengalaman baru.' : 'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Anda berkenan hadir dan berbagi momen istimewa ini.'}</p></section>
  const agenda = <section className="invite-section agenda-section"><span className="section-label">The schedule</span><h2>{templateId===13 ? 'Rangkaian Iftar' : 'Agenda Acara'}</h2><div className="agenda-list"><p><b>09.00</b> Registrasi & welcome session</p><p><b>10.00</b> Opening ceremony</p><p><b>11.00</b> Main session & activities</p><p><b>13.00</b> Networking & closing</p></div></section>
  const timeline = <section className="invite-section timeline-section"><span className="section-label">The journey</span><h2>Perjalanan & Kenangan</h2><div className="timeline"><p><b>2018</b> Awal perjalanan</p><p><b>2022</b> Momen berharga</p><p><b>2027</b> Babak baru dimulai</p></div></section>
  const open = () => { setOpened(true); audio.current?.play().catch(()=>{}) }
  return <main ref={root} className={layoutClass} style={{'--paper': data.paperColor || item.colors?.paper, '--ink': data.inkColor || item.colors?.ink, '--accent': data.accentColor || item.colors?.accent, '--muted': item.colors?.muted}}>
    {item.theme && <Ornaments item={item}/>}
    {opened && item.theme && <div className="gates" aria-hidden="true"><i/><i/></div>}
    {!opened && item.premium && <Opening kind={item.premium} title={title} guest={guestName} onDone={open}/>}
    {!opened && !item.premium && <div className="cover-screen"><div className="cover-inner"><span className="cover-brand">INVITESTUDIO · DIGITAL INVITATION</span><div className="cover-flower">{templateId===13?'☾':templateId===15?'✧':'✳'}</div><p>Kepada Yth.</p><h2>{guestName || 'Tamu Undangan'}</h2><span className="cover-line"/><p>{eyebrow}</p><h1>{title}</h1><button className="invite-button" onClick={() => { setOpened(true); audio.current?.play().catch(()=>{}) }}>Buka Undangan <ArrowDown size={15}/></button><small>Mohon maaf apabila ada kesalahan penulisan nama</small></div></div>}
    <div className="invite-toolbar"><span>{item.name}</span></div>
    {safeUrl(data.musicUrl) && <><audio ref={audio} loop src={data.musicUrl} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/>{opened && <button className="music-fab" onClick={toggleMusic} aria-label={playing?'Jeda musik':'Putar musik'}>{playing?<Pause size={18}/>:<Music2 size={18}/>}</button>}</>}
    {item.premium ? (opened && <Scene kind={item.premium} title={title} date={eventDate} photo={data.photoData}/>) : <header className="invite-hero">
      <div className="invite-hero-content"><span className="invite-eyebrow">{item.category} · {eyebrow}</span><div className="hero-symbol">{[3,11,12,13].includes(templateId)?'۞':[6,7,10].includes(templateId)?'✦':'✳'}</div><h1>{title}</h1><p>{eventSubtitle}</p><div className="hero-date">{eventDate}</div></div>
      <HeroArtwork id={templateId} photo={data.photoData} head={head}/>
      <a href="#invite-details" className="scroll-cue"><ArrowDown size={17}/></a>
    </header>}
    <div id="invite-details">
      {intro}
      {people}
      <section className="invite-section countdown-section"><span className="section-label">Save the date</span><h2>Menuju Hari Istimewa</h2><Countdown dateTime={eventDateTime}/></section>
      {[14,15,20,13,6,7].includes(templateId) && <section className="invite-section agenda-section"><span className="section-label">The schedule</span><h2>{templateId===13 ? 'Rangkaian Iftar' : 'Agenda Acara'}</h2><div className="agenda-list">{(data.agenda || ['09.00|Registrasi & welcome session','10.00|Opening ceremony','11.00|Main session & activities','13.00|Networking & closing']).map((entry,i)=>{const [time,activity]=String(entry).split('|');return <p key={i}><b>{time}</b> {activity}</p>})}</div></section>}
      {[9,17,19,1,16].includes(templateId) && timeline}
      <section className="invite-section details-section"><span className="section-label">The details</span><h2>Waktu & Tempat</h2>{info}<a className="text-link" href={mapUrl} target="_blank" rel="noreferrer"><MapPin size={15}/> Buka lokasi di Google Maps</a>{calendarUrl && <a className="text-link" href={calendarUrl} target="_blank" rel="noreferrer"><CalendarPlus size={15}/> Simpan ke kalender</a>}</section>
      {[3,9,11,12,14,15,19,20].includes(templateId) && <section className="invite-section host-section"><span className="section-label">With gratitude</span><h2>{templateId===14||templateId===15||templateId===20?'Meet the community':'Keluarga & Penyelenggara'}</h2><div className="host-card"><Users/><div><b>{hostName}</b><small>{hostNote}</small></div></div></section>}
      <section className="invite-section gallery-section"><span className="section-label">Little moments</span><h2>{templateId===15||templateId===20?'Event highlights':'Galeri Kenangan'}</h2>{gallery}<button className="text-link button-link" onClick={() => setShowGallery(!showGallery)}>{showGallery?'Tutup galeri':'Lihat detail galeri'} <ArrowDown size={14}/></button>{showGallery&&<p className="gallery-note">{data.photoData?'Foto pilihan ditampilkan di galeri.':'Tambahkan foto melalui editor untuk mempersonalisasi galeri.'}</p>}</section>
      <section className="invite-section rsvp-section"><span className="section-label">Kindly respond</span><h2>{templateId===14||templateId===15||templateId===20?'Registrasi Kehadiran':'Konfirmasi Kehadiran'}</h2>{rsvp}{wishes.length>0 && <ul className="wishes">{wishes.map((w,i)=><li key={i}><b>{w.name}</b> <small>{w.attendance}</small><p>{w.message}</p></li>)}</ul>}</section>
      {gift}
      <footer className="invite-footer"><Heart size={16}/> Made with love · InviteStudio <button onClick={share}><Share2 size={14}/> {copied==='link'?'Link disalin':'Bagikan undangan'}</button></footer>
    </div>
  </main>
}
