import { isWeddingId } from '../data/themes'
// Ilustrasi bawaan; otomatis diganti foto asli bila diunggah.
const Bride = ({ x, head }) => <g transform={`translate(${x})`}>
  <path d="M-34 62Q-38 18 0 18T34 62L40 118H-40Z" fill="#4a3028"/><path d="M-30 40Q-58 90-54 160H54Q58 90 30 40Z" fill="#fff" opacity=".55"/>
  <path d="M-48 170Q-44 108-12 100H12Q44 108 48 170Z" fill="#fbf7f0"/><rect x="-8" y="82" width="16" height="22" fill="#e8b996"/><ellipse cy="64" rx="24" ry="29" fill="#f2c9a5"/>
  <path d="M-25 62Q-24 30 4 33Q27 36 25 64Q8 58 2 44Q-6 58-25 62Z" fill="#4a3028"/><Face/><circle cx="17" cy="38" r="6" fill="#d9a5a0"/>{head && <path d={head === 'suntiang' ? 'M-36 46L-38 20L-22 30L-14 12L0 26L14 12L22 30L38 20L36 46Q0 24-36 46Z' : 'M-24 40L-20 24L-8 32L0 16L8 32L20 24L24 40Q0 28-24 40Z'} fill="#d4a93c"/>}</g>
const Groom = ({ x, cap, small, head }) => <g transform={`translate(${x}) ${small ? 'translate(0 34) scale(.8)' : ''}`}>
  <path d="M-50 170Q-46 106-14 98H14Q46 106 50 170Z" fill="#26344a"/><path d="M-13 98L0 140L13 98Z" fill="#fff"/><path d="M-4 104H4L6 128L0 136L-6 128Z" fill="#a8894f"/>
  <rect x="-9" y="80" width="18" height="22" fill="#d9a67f"/><ellipse cy="62" rx="25" ry="29" fill="#e8b890"/><path d="M-27 60Q-32 26 4 30Q32 32 26 62Q20 44 12 42Q-6 50-20 45Z" fill="#231a17"/><Face/>
  {cap && <path d="M-36 34L0 20L36 34L0 48ZM30 37V62" fill="#14213a" stroke="#c8a968" strokeWidth="2"/>}{head && <path d="M-28 44Q-32 18 0 20Q32 18 28 44Q0 30-28 44Z" fill="#5a3a1e" stroke="#d4a93c" strokeWidth="2"/>}</g>
const Face = () => <g fill="none" stroke="#4a3028" strokeWidth="2" strokeLinecap="round"><path d="M-13 62q4-3 8 0M5 62q4-3 8 0M-7 77q7 6 14 0"/></g>

export default function Portrait({ kind = 'pair', src, alt = 'Foto', head }) {
  if (src) return <img className="portrait" src={src} alt={alt}/>
  return <svg className="portrait" viewBox="-80 10 160 160" preserveAspectRatio="xMidYMax meet" role="img" aria-label={alt}>
    <circle cy="85" r="68" fill="var(--accent, #b49a68)" opacity=".22"/>
    {kind === 'pair' ? <><Groom x={30} head={head}/><Bride x={-28} head={head}/></> : kind === 'bride' ? <Bride x={0} head={head}/> : kind === 'child' ? <Groom x={0} small/> : <Groom x={0} cap={kind === 'graduate'} head={head}/>}
  </svg>
}
export const heroKind = id => isWeddingId(id) ? 'pair' : id === 9 ? 'graduate' : [7,10,11].includes(id) ? 'child' : id === 8 ? 'bride' : 'groom'
