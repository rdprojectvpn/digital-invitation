export const Motif = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} fillRule="evenodd" fill="currentColor"/></svg>
export default function Ornaments({ item }) {
  return <div className={`ornaments anim-${item.anim}`} aria-hidden="true">{Array.from({length:14},(_,i) =>
    <span key={i} style={{left:`${(i*37)%96}%`,top:`${(i*53)%92}vh`,width:10+i%4*5,animationDelay:`${-i*.9}s`,animationDuration:`${7+i%5*2}s`}}><Motif d={item.theme.motif}/></span>)}</div>
}
