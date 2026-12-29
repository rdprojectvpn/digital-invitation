import { useEffect, useState } from 'react'
import Portrait from './Portrait'
import '../styles/premium.css'

const Gunungan = ({ className }) => <svg className={className} viewBox="0 0 100 160" aria-hidden="true"><path d="M50 2C58 30 76 40 82 62C96 78 92 112 78 134H22C8 112 4 78 18 62C24 40 42 30 50 2Z" fill="#5a3219" stroke="#e2b65a" strokeWidth="2"/><g fill="none" stroke="#e2b65a" strokeWidth="1.4"><path d="M50 22V134M50 60Q30 50 24 74M50 60Q70 50 76 74M50 88Q28 80 20 104M50 88Q72 80 80 104"/><path d="M34 134V108L50 96L66 108V134"/></g><path d="M44 134H56V158H44Z" fill="#e2b65a"/></svg>
const Candi = ({ flip }) => <svg className={`candi ${flip ? 'right' : 'left'}`} viewBox="0 0 60 200" preserveAspectRatio="none" aria-hidden="true"><path d="M60 0H48V22H38V46H28V76H18V112H9V160H0V200H60Z" fill="#8d4a32" stroke="#e8c07a"/><path d="M60 40H44M60 70H34M60 104H24M60 150H14" stroke="#e8c07a" fill="none"/></svg>

export function Opening({ kind, title, guest, onDone }) {
  const [go, setGo] = useState(false)
  useEffect(() => { if (!go) return; const t = setTimeout(onDone, 1700); return () => clearTimeout(t) }, [go])
  return <div className={`cover-screen opening op-${kind} ${go ? 'go' : ''}`}>
    {kind === 'jawa' && <><Gunungan className="door a"/><Gunungan className="door b"/></>}
    {kind === 'bali' && <><Candi/><Candi flip/></>}
    {kind === 'amplop' && <div className="envelope" aria-hidden="true"><div className="letter">Save the date</div><div className="pocket"/><div className="flap"/><div className="seal">♥</div></div>}
    {kind === 'serial' && <div className="intro-logo" aria-hidden="true">CINTA<br/>SERIES</div>}
    {kind === 'chat' && <div className="typing" aria-hidden="true"><i/><i/><i/></div>}
    <div className="op-text"><p>Kepada Yth. {guest}</p><h1>{title}</h1><button className="invite-button" onClick={() => setGo(true)}>Buka Undangan</button></div>
  </div>
}

export function Scene({ kind, title, date, photo }) {
  const pic = <Portrait src={photo} alt={title} head={kind === 'jawa' ? 'blangkon' : kind === 'bali' ? 'udeng' : ''}/>
  if (kind === 'jawa') return <header className="scene s-jawa"><Gunungan className="sway"/><div className="pendopo">{pic}</div><h1>{title}</h1><p>{date}</p></header>
  if (kind === 'bali') return <header className="scene s-bali"><div className="sun"/><Candi/><Candi flip/><div className="rise">{pic}</div><h1>{title}</h1><p>{date}</p><div className="waves"/></header>
  if (kind === 'amplop') return <header className="scene s-amplop"><figure className="polaroid p1">{pic}<figcaption>{title}</figcaption></figure><figure className="polaroid p2"><Portrait kind="bride" alt=""/><figcaption>{date}</figcaption></figure></header>
  if (kind === 'serial') return <header className="scene s-serial"><div className="poster">{pic}</div><h1>{title}</h1><p><b>Episode baru</b>, {date}</p><div className="episodes">{['Pertama bertemu','Lamaran','Hari akad'].map((e, i) => <div key={e}><span>{i + 1}</span>{e}</div>)}</div></header>
  return <header className="scene s-chat"><div className="avatar">{pic}</div>{['Hai! Ada kabar bahagia 🎉', `Kami, ${title}, akan menikah`, `Catat ya: ${date}`, 'Kamu datang, kan? 🥰'].map((m, i) => <p key={m} className={i === 2 ? 'me' : ''} style={{ animationDelay: `${i * .9 + .3}s` }}>{m}</p>)}</header>
}

// Bagian muncul saat digulir; tiap desain punya gerakannya sendiri.
export function useReveal(ref, active) {
  useEffect(() => {
    if (!active || !ref.current || !window.IntersectionObserver) return
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('seen')), { threshold: .12 })
    ref.current.querySelectorAll('.invite-section').forEach(s => { s.classList.add('reveal'); io.observe(s) })
    return () => io.disconnect()
  }, [active])
}
