import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Eye, Save, Upload, ExternalLink } from 'lucide-react'
import { getTemplate, isWeddingId } from '../data/themes'
import InvitationRenderer from '../components/InvitationRenderer'
import '../styles/editor.css'
import { sb } from '../lib/supabase'
import { compress, shareLink } from '../lib/share'
import { getUser, saveDraftRecord } from '../lib/auth'

const blankDraft = (item) => ({
  title: isWeddingId(item.id) ? '' : item.name,
  guestName: 'Tamu Undangan', subtitle: item.tagline,
  date: 'Sabtu, 24 Januari 2027', dateTime: '2027-01-24T10:00', time: '10.00 WIB – selesai',
  place: 'The Garden House, Jakarta', address: 'Jl. Contoh No. 12, Jakarta', mapUrl: '',
  paperColor: '', inkColor: '', accentColor: '',
  brideName: 'Alexandra', groomName: 'Michael', brideParents: '', groomParents: '', bankName: '', bankAccount: '', bankOwner: '',
  hostName: 'Keluarga besar', hostNote: 'Dengan hormat mengundang kehadiran Anda',
  agenda: ['09.00|Registrasi & welcome session','10.00|Opening ceremony','11.00|Main session & activities','13.00|Networking & closing'], musicUrl: '',
})

export default function Editor() {
  const { id } = useParams()
  const item = getTemplate(id)
  const storageKey = `invitestudio-draft-${id}`
  const [data, setData] = useState(() => {
    if (!item) return {}
    try { return { ...blankDraft(item), ...JSON.parse(localStorage.getItem(storageKey) || '{}') } }
    catch { return blankDraft(item) }
  })
  const [link, setLink] = useState('')
  const [saved, setSaved] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  useEffect(() => { window.scrollTo(0, 0) }, [id])
  const update = (key, value) => { setData(prev => ({ ...prev, [key]: value })); setSaved(false) }
  if (!item) return <main className="editor-missing"><h2>Template tidak ditemukan</h2><Link to="/">Kembali ke koleksi</Link></main>
  const saveDraft = () => {
    try { localStorage.setItem(storageKey, JSON.stringify(data)); saveDraftRecord({key:storageKey,templateId:item.id,templateName:item.name,title:data.title || `${data.brideName} & ${data.groomName}`,date:data.date,updatedAt:Date.now(),owner:getUser()?.email}); setSaved(true) }
    catch { alert('Penyimpanan gagal. Coba kurangi ukuran foto atau hapus data browser yang tidak diperlukan.') }
  }
  const loadPhotos = async (key, files, many) => {
    const list = [...(files || [])].filter(f => f.type.startsWith('image/')).slice(0, many ? 6 : 1)
    if (!list.length) return
    try { const out = await Promise.all(list.map(f => compress(f))); update(key, many ? out : out[0]) }
    catch { alert('Foto tidak bisa dibaca. Coba file JPG atau PNG.') }
  }
  const field = (label, name, placeholder) => <label className="editor-field" key={name}><span>{label}</span><input value={data[name] || ''} onChange={e => update(name, e.target.value)} placeholder={placeholder || label}/></label>
  const upload = (label, key, many) => <div className="photo-slot" key={key}><label className="upload-area"><Upload size={18}/><span>{label}</span><input type="file" accept="image/*" multiple={many} onChange={e => loadPhotos(key, e.target.files, many)}/></label>{data[key]?.length > 0 && <div className="photo-loaded">{[].concat(data[key]).map((s,i) => <img key={i} src={s} alt={label}/>)}<button type="button" onClick={() => update(key, many ? [] : '')}>Hapus</button></div>}</div>
  const [busy, setBusy] = useState(false)
  const publish = async () => {
    setBusy(true)
    const { _pubId, ...body } = data
    const { data: pid, error } = await sb.rpc('publish', { p_id: _pubId || null, p_template: item.id, p_data: body })
    setBusy(false)
    if (error) { alert(error.message); return null }
    const next = { ...data, _pubId: pid }; setData(next)
    try { localStorage.setItem(storageKey, JSON.stringify(next)) } catch { alert('Draft tidak bisa disimpan di browser. Jangan terbitkan ulang sebelum menyalin link.') }
    return `${location.origin}${location.pathname}#/i/${pid}`
  }
  const makeLink = async () => { const url = sb ? await publish() : shareLink(item.id, data); if (!url) return; setLink(url); try { await navigator.clipboard.writeText(url) } catch {} }
  const wedding = isWeddingId(item.id)
  return <main className="editor-page">
    <header className="editor-topbar"><Link to={`/preview/${id}`}><ArrowLeft size={16}/> Kembali</Link><div><b>EDITOR UNDANGAN</b><small>{item.name}</small></div><button className="save-button" onClick={saveDraft}><Save size={15}/> Simpan</button></header>
    <div className="editor-layout">
      <section className="editor-panel">
        <div className="editor-heading"><span className="editor-kicker">PERSONALISASI</span><h1>Atur undanganmu.</h1><p>Perubahan akan terlihat langsung pada preview.</p></div>
        <div className="editor-group"><h2>01 · Informasi acara</h2>{field('Judul acara (kosongkan untuk nama mempelai)','title')}{field('Nama tamu (sampul)','guestName')}{field('Kalimat pembuka','subtitle')}{field('Tanggal acara','date')}<label className="editor-field"><span>Tanggal & waktu countdown</span><input type="datetime-local" value={data.dateTime || "2027-01-24T10:00"} onChange={e=>{const v=e.target.value; update('dateTime',v); if(v) update('date', new Date(v).toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}}/></label>{field('Waktu acara','time')}{field('Nama tempat','place')}{field('Alamat lengkap','address')}{field('Link Google Maps (opsional)','mapUrl','https://maps.google.com/...')}{field('Nama keluarga / penyelenggara','hostName')}{field('Pesan penyelenggara','hostNote')}</div>
        <div className="editor-group"><h2>02 · Warna tema</h2><div className="color-fields">{[['Warna latar','paperColor'],['Warna teks','inkColor'],['Warna aksen','accentColor']].map(([label,key])=><label key={key} className="color-field"><span>{label}</span><input type="color" value={data[key] || '#888888'} onChange={e=>update(key,e.target.value)}/><code>{data[key] || 'bawaan tema'}</code></label>)}</div></div>
        <div className="editor-group"><h2>03 · Agenda acara</h2>{(data.agenda || []).map((entry,i)=><label className="editor-field" key={i}><span>Agenda {i+1} · format jam|kegiatan</span><input value={entry} onChange={e=>update("agenda",data.agenda.map((v,j)=>j===i?e.target.value:v))}/></label>)}<p className="editor-hint">Gunakan format contoh: 09.00|Registrasi tamu.</p></div><div className="editor-group"><h2>04 · Musik latar</h2>{field('URL file audio MP3 (opsional)','musicUrl','https://.../musik.mp3')}<p className="editor-hint">Gunakan URL audio langsung yang kamu miliki hak penggunaannya. Pemutaran dapat dibatasi oleh browser.</p></div><div className="editor-group"><h2>05 · Foto</h2>{upload(wedding?'Foto berdua (sampul utama)':'Foto utama','photoData')}{wedding && <>{upload('Foto mempelai wanita','bridePhoto')}{upload('Foto mempelai pria','groomPhoto')}</>}{upload('Galeri (maksimal 6 foto)','gallery',true)}<p className="editor-hint">Foto dikecilkan otomatis. Tanpa foto, ilustrasi bawaan yang tampil.</p></div>
        {wedding && <div className="editor-group"><h2>06 · Mempelai</h2>{field('Nama mempelai wanita','brideName')}{field('Orang tua mempelai wanita','brideParents')}{field('Nama mempelai pria','groomName')}{field('Orang tua mempelai pria','groomParents')}</div>}
        <div className="editor-group"><h2>Amplop digital (opsional)</h2>{field('Bank / e-wallet','bankName')}{field('Nomor rekening','bankAccount')}{field('Atas nama','bankOwner')}</div>
        <div className="editor-group"><h2>Bagikan</h2><button type="button" className="preview-toggle" disabled={busy} onClick={makeLink}>{busy ? 'Menerbitkan…' : !sb ? 'Buat & salin link undangan' : data._pubId ? 'Perbarui & salin link' : 'Terbitkan (10 koin)'}</button>{link && <><input readOnly value={link} onFocus={e=>e.target.select()}/><p className="editor-hint">Tambahkan &to=Nama%20Tamu di akhir link untuk nama tamu. {sb ? 'Foto ikut tersimpan. Tekan Perbarui setelah mengedit.' : 'Foto unggahan belum ikut terkirim lewat link.'}</p></>}</div>
        <div className="editor-actions"><button className="save-button wide" onClick={saveDraft}><Save size={16}/> {saved ? 'Draft tersimpan' : 'Simpan draft'}</button><button className="preview-toggle" onClick={()=>setShowPreview(v=>!v)}><Eye size={16}/>{showPreview?'Sembunyikan preview':'Lihat preview'}</button>{saved && <p className="saved-note"><Check size={15}/> Draft tersimpan di perangkat ini.</p>}</div>
      </section>
      <section className={`editor-preview ${showPreview?'preview-mobile-visible':''}`}>
        <div className="preview-caption"><span>LIVE PREVIEW</span><small>{item.name}</small></div>
        <div className="invitation-preview-wrap"><InvitationRenderer id={id} data={data}/></div>
        <p className="preview-footnote"><ExternalLink size={13}/> Tamu melihat versi terakhir yang dibagikan.</p>
      </section>
    </div>
  </main>
}
