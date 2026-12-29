import { useState } from 'react'
import { Link } from 'react-router-dom'
import { themes, variantsOf, premium } from '../data/themes'
import Portrait from './Portrait'
import { Motif } from './Ornaments'
export default function ThemeGallery() {
  const [key, setKey] = useState('jawa')
  return <section className="catalog theme-gallery"><h2>Desain sinematik</h2><div className="variant-grid">{premium.map(p => <Link key={p.id} to={`/preview/${p.id}`} className="variant" style={{background:p.colors.paper,color:p.colors.ink}}><div className="variant-art"><Portrait/></div><b>{p.name}</b></Link>)}</div><h2>Tema adat & tren beranimasi</h2><p>{themes.length} tema, masing-masing 20 varian.</p>
    <div className="category-pills">{themes.map(t => <button key={t.key} className={key === t.key ? 'active' : ''} onClick={() => setKey(t.key)}>{t.name}</button>)}</div>
    <div className="variant-grid">{variantsOf(key).map(v => <Link key={v.id} to={`/preview/${v.id}`} className={`variant frame-${v.frame}`} style={{'--accent':v.colors.accent, background:v.colors.paper, color:v.colors.ink}}>
      <span className="variant-motif"><Motif d={v.theme.motif}/></span><div className="variant-art"><Portrait head={v.theme.head}/></div><b>{v.name}</b></Link>)}</div></section>
}
