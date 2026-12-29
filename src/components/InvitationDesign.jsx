import { useEffect, useMemo, useState } from 'react'
import { MapPin, CalendarDays, Clock3, Heart, Music2, Share2, Check, ArrowDown, Send, Sparkles, Gift, Ticket, Users, Camera, MoonStar, GraduationCap, Home, Mic2 } from 'lucide-react'
import { templates } from '../data/templates'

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

function HeroArtwork({ id }) {
  const icon = id === 9 ? <GraduationCap/> : id === 13 ? <MoonStar/> : id === 18 ? <Home/> : id === 14 || id === 15 ? <Mic2/> : id === 20 ? <Ticket/> : id === 10 || id === 7 ? <Gift/> : id === 6 || id === 8 ? <Sparkles/> : <Heart/>
  return <div className={`hero-artwork artwork-${id}`} aria-hidden="true">
    <div className="art-shape shape-a"/><div className="art-shape shape-b"/><div className="art-shape shape-c"/>
    <div className="art-emblem">{icon}</div>
    <span className="art-caption art-caption-top">{String(id).padStart(2,'0')} / INVITESTUDIO</span>
    <span className="art-caption art-caption-bottom">A MOMENT TO REMEMBER</span>
  </div>
}

export default function InvitationDesign({ templateId, data = {}, previewMode = false }) {
  const item = templates[templateId - 1]
  const [opened, setOpened] = useState(false)
  const [sent, setSent] = useState(false)
  const routeQuery = window.location.hash.includes('?') ? window.location.hash.split('?')[1] : window.location.search.slice(1)
  const [guest, setGuest] = useState(new URLSearchParams(routeQuery).get('to') || 'Tamu Undangan')
  const [attendance, setAttendance] = useState('Hadir')
  const [message, setMessage] = useState('')
  const [showGallery, setShowGallery] = useState(false)
  const [copied, setCopied] = useState(false)
  const isWedding = [1,2,3,4,5,12,16,17].includes(templateId)
  const title = data.title || (isWedding ? sample.couple : ([7,10,11].includes(templateId) ? sample.child : item.name))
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
  const mapUrl = data.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(eventAddress)}`
  const share = async () => {
    const url = window.location.href
    if (navigator.share) {
      try { await navigator.share({ title: item.name, text: `Undangan ${title}`, url }) }
      catch { /* User may dismiss the native share sheet. */ }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    }
  }
  const layoutClass = `invite invite-${item.slug} layout-${templateId}${previewMode ? ' preview-embed' : ''}`
  const info = <div className="event-details">
    <div><CalendarDays/><span><b>{eventDate}</b><small>Tanggal acara</small></span></div>
    <div><Clock3/><span><b>{eventTime}</b><small>Waktu acara</small></span></div>
    <div><MapPin/><span><b>{eventPlace}</b><small>{eventAddress}</small></span></div>
  </div>
  const rsvp = <form className="rsvp-form" onSubmit={e => { e.preventDefault(); setSent(true) }}>
    <label>Nama Anda<input value={guest} onChange={e => setGuest(e.target.value)} required/></label>
    <label>Konfirmasi kehadiran<select value={attendance} onChange={e => setAttendance(e.target.value)}><option>Hadir</option><option>Belum bisa hadir</option></select></label>
    <label>Ucapan<textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Tuliskan doa atau ucapan..." rows="3"/></label>
    <button className="invite-button" type="submit"><Send size={15}/> Kirim konfirmasi</button>
    {sent && <p className="success"><Check size={15}/> Terima kasih, konfirmasi tersimpan dalam sesi demo ini.</p>}
    <small className="form-note">Demo UI: RSVP belum dikirim ke server.</small>
  </form>
  const gallery = <div className="photo-grid">
    <div className="photo photo-one">{data.photoData ? <img src={data.photoData} alt="Foto acara"/> : <><Camera/><span>Moments</span></>}</div>
    <div className="photo photo-two"><span>Together</span></div>
    <div className="photo photo-three"><span>Forever</span></div>
  </div>
  const intro = <section className="invite-section intro-section"><span className="section-label">{templateId >= 11 && templateId <= 13 ? 'بِسْمِ اللَّهِ' : 'A note from us'}</span><h2>{templateId===14||templateId===15||templateId===20 ? 'Be part of the experience' : templateId===9 ? 'A milestone worth celebrating' : 'Dengan penuh kebahagiaan'}</h2><p>{templateId===14||templateId===15||templateId===20 ? 'Kami mengundang Anda untuk bergabung dalam sebuah acara penuh ide, inspirasi, koneksi, dan pengalaman baru.' : 'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Anda berkenan hadir dan berbagi momen istimewa ini.'}</p></section>
  const agenda = <section className="invite-section agenda-section"><span className="section-label">The schedule</span><h2>{templateId===13 ? 'Rangkaian Iftar' : 'Agenda Acara'}</h2><div className="agenda-list"><p><b>09.00</b> Registrasi & welcome session</p><p><b>10.00</b> Opening ceremony</p><p><b>11.00</b> Main session & activities</p><p><b>13.00</b> Networking & closing</p></div></section>
  const timeline = <section className="invite-section timeline-section"><span className="section-label">The journey</span><h2>Perjalanan & Kenangan</h2><div className="timeline"><p><b>2018</b> Awal perjalanan</p><p><b>2022</b> Momen berharga</p><p><b>2027</b> Babak baru dimulai</p></div></section>
  return <main className={layoutClass} style={{'--paper': data.paperColor || undefined, '--ink': data.inkColor || undefined, '--accent': data.accentColor || undefined}}>
    {!opened && <div className="cover-screen"><div className="cover-inner"><span className="cover-brand">INVITESTUDIO · DIGITAL INVITATION</span><div className="cover-flower">{templateId===13?'☾':templateId===15?'✧':'✳'}</div><p>Kepada Yth.</p><h2>{guestName || 'Tamu Undangan'}</h2><span className="cover-line"/><p>{eyebrow}</p><h1>{title}</h1><button className="invite-button" onClick={() => setOpened(true)}>Buka Undangan <ArrowDown size={15}/></button><small>Mohon maaf apabila ada kesalahan penulisan nama</small></div></div>}
    <div className="invite-toolbar"><span>{item.name} <small>Preview template</small></span>{data.musicUrl ? <audio className="invite-audio" controls src={data.musicUrl}/> : <span className="toolbar-note"><Music2 size={14}/> Musik belum ditambahkan</span>}</div>
    <header className="invite-hero">
      <div className="invite-hero-content"><span className="invite-eyebrow">{item.category} · {eyebrow}</span><div className="hero-symbol">{[3,11,12,13].includes(templateId)?'۞':[6,7,10].includes(templateId)?'✦':'✳'}</div><h1>{title}</h1><p>{eventSubtitle}</p><div className="hero-date">{eventDate}</div></div>
      <HeroArtwork id={templateId}/>
      <a href="#invite-details" className="scroll-cue"><ArrowDown size={17}/></a>
    </header>
    <div id="invite-details">
      {intro}
      <section className="invite-section countdown-section"><span className="section-label">Save the date</span><h2>Menuju Hari Istimewa</h2><Countdown dateTime={eventDateTime}/></section>
      {[14,15,20,13,6,7].includes(templateId) && <section className="invite-section agenda-section"><span className="section-label">The schedule</span><h2>{templateId===13 ? 'Rangkaian Iftar' : 'Agenda Acara'}</h2><div className="agenda-list">{(data.agenda || ['09.00|Registrasi & welcome session','10.00|Opening ceremony','11.00|Main session & activities','13.00|Networking & closing']).map((entry,i)=>{const [time,activity]=String(entry).split('|');return <p key={i}><b>{time}</b> {activity}</p>})}</div></section>}
      {[9,17,19,1,16].includes(templateId) && timeline}
      <section className="invite-section details-section"><span className="section-label">The details</span><h2>Waktu & Tempat</h2>{info}<a className="text-link" href={mapUrl} target="_blank" rel="noreferrer"><MapPin size={15}/> Buka lokasi di Google Maps</a></section>
      {[3,9,11,12,14,15,19,20].includes(templateId) && <section className="invite-section host-section"><span className="section-label">With gratitude</span><h2>{templateId===14||templateId===15||templateId===20?'Meet the community':'Keluarga & Penyelenggara'}</h2><div className="host-card"><Users/><div><b>{hostName}</b><small>{hostNote}</small></div></div></section>}
      <section className="invite-section gallery-section"><span className="section-label">Little moments</span><h2>{templateId===15||templateId===20?'Event highlights':'Galeri Kenangan'}</h2>{gallery}<button className="text-link button-link" onClick={() => setShowGallery(!showGallery)}>{showGallery?'Tutup galeri':'Lihat detail galeri'} <ArrowDown size={14}/></button>{showGallery&&<p className="gallery-note">{data.photoData?'Foto pilihan ditampilkan di galeri.':'Tambahkan foto melalui editor untuk mempersonalisasi galeri.'}</p>}</section>
      <section className="invite-section rsvp-section"><span className="section-label">Kindly respond</span><h2>{templateId===14||templateId===15||templateId===20?'Registrasi Kehadiran':'Konfirmasi Kehadiran'}</h2>{rsvp}</section>
      <footer className="invite-footer"><Heart size={16}/> Made with love · InviteStudio <button onClick={share}><Share2 size={14}/> {copied?'Link disalin':'Bagikan undangan'}</button></footer>
    </div>
  </main>
}
