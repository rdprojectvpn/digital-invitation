import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Eye, Save, Upload, ExternalLink } from 'lucide-react'
import { templates } from '../data/templates'
import InvitationRenderer from '../components/InvitationRenderer'
import '../styles/editor.css'
import { getUser, saveDraftRecord } from '../lib/auth'

const blankDraft = (item) => ({
  title: [1,2,3,4,5,12,16,17].includes(item.id) ? 'Alexandra & Michael' : item.name,
  guestName: 'Tamu Undangan', subtitle: item.tagline,
  date: 'Sabtu, 24 Januari 2027', dateTime: '2027-01-24T10:00', time: '10.00 WIB – selesai',
  place: 'The Garden House, Jakarta', address: 'Jl. Contoh No. 12, Jakarta', mapUrl: '',
  paperColor: '#f6f0e4', inkColor: '#343a32', accentColor: '#a88d5e',
  hostName: 'Keluarga besar', hostNote: 'Dengan hormat mengundang kehadiran Anda',
  agenda: ['09.00|Registrasi & welcome session','10.00|Opening ceremony','11.00|Main session & activities','13.00|Networking & closing'], musicUrl: '',
})

export default function Editor() {
  const { id } = useParams()
  const item = templates.find(t => t.id === Number(id))
  const storageKey = `invitestudio-draft-${id}`
  const [data, setData] = useState(() => {
    if (!item) return {}
    try { return { ...blankDraft(item), ...JSON.parse(localStorage.getItem(storageKey) || '{}') } }
    catch { return blankDraft(item) }
  })
  const [photo, setPhoto] = useState('')
  const [saved, setSaved] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  useEffect(() => { window.scrollTo(0, 0) }, [id])
  const update = (key, value) => { setData(prev => ({ ...prev, [key]: value })); setSaved(false) }
  const dateHelp = useMemo(() => 'Contoh: Sabtu, 24 Januari 2027', [])
  if (!item) return <main className="editor-missing"><h2>Template tidak ditemukan</h2><Link to="/">Kembali ke koleksi</Link></main>
  const saveDraft = () => {
    try { localStorage.setItem(storageKey, JSON.stringify(data)); saveDraftRecord({key:storageKey,templateId:item.id,templateName:item.name,title:data.title,date:data.date,updatedAt:Date.now(),owner:getUser()?.email}); setSaved(true) }
    catch { alert('Penyimpanan gagal. Coba kurangi ukuran foto atau hapus data browser yang tidak diperlukan.') }
  }
  const loadPhoto = (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) return alert('Pilih file gambar.')
    if (file.size > 2 * 1024 * 1024) return alert('Ukuran foto maksimal 2 MB untuk tahap ini.')
    const reader = new FileReader()
    reader.onload = () => { const value=String(reader.result); setPhoto(value); update('photoData', value) }
    reader.readAsDataURL(file)
  }
  const Field = ({ label, name, placeholder, help }) => <label className="editor-field"><span>{label}</span><input value={data[name] || ''} onChange={e => update(name, e.target.value)} placeholder={placeholder || label}/>{help && <small>{help}</small>}</label>
  return <main className="editor-page">
    <header className="editor-topbar"><Link to={`/preview/${id}`}><ArrowLeft size={16}/> Kembali</Link><div><b>EDITOR UNDANGAN</b><small>{String(item.id).padStart(2,'0')} / 20 · {item.name}</small></div><button className="save-button" onClick={saveDraft}><Save size={15}/> Simpan</button></header>
    <div className="editor-layout">
      <section className="editor-panel">
        <div className="editor-heading"><span className="editor-kicker">PERSONALISASI</span><h1>Atur undanganmu.</h1><p>Perubahan akan terlihat langsung pada preview.</p></div>
        <div className="editor-group"><h2>01 · Informasi acara</h2><Field label="Nama / Judul acara" name="title"/><Field label="Nama tamu (sampul)" name="guestName"/><Field label="Kalimat pembuka" name="subtitle"/><Field label="Tanggal acara" name="date" help={dateHelp}/><label className="editor-field"><span>Tanggal & waktu countdown</span><input type="datetime-local" value={data.dateTime || "2027-01-24T10:00"} onChange={e=>update("dateTime",e.target.value)}/></label><Field label="Waktu acara" name="time"/><Field label="Nama tempat" name="place"/><Field label="Alamat lengkap" name="address"/><Field label="Link Google Maps (opsional)" name="mapUrl" placeholder="https://maps.google.com/..."/><Field label="Nama keluarga / penyelenggara" name="hostName"/><Field label="Pesan penyelenggara" name="hostNote"/></div>
        <div className="editor-group"><h2>02 · Warna tema</h2><div className="color-fields">{[['Warna latar','paperColor'],['Warna teks','inkColor'],['Warna aksen','accentColor']].map(([label,key])=><label key={key} className="color-field"><span>{label}</span><input type="color" value={data[key]} onChange={e=>update(key,e.target.value)}/><code>{data[key]}</code></label>)}</div></div>
        <div className="editor-group"><h2>03 · Agenda acara</h2>{(data.agenda || []).map((entry,i)=><label className="editor-field" key={i}><span>Agenda {i+1} · format jam|kegiatan</span><input value={entry} onChange={e=>update("agenda",data.agenda.map((v,j)=>j===i?e.target.value:v))}/></label>)}<p className="editor-hint">Gunakan format contoh: 09.00|Registrasi tamu.</p></div><div className="editor-group"><h2>04 · Musik latar</h2><Field label="URL file audio MP3 (opsional)" name="musicUrl" placeholder="https://.../musik.mp3"/><p className="editor-hint">Gunakan URL audio langsung yang kamu miliki hak penggunaannya. Pemutaran dapat dibatasi oleh browser.</p></div><div className="editor-group"><h2>05 · Foto utama</h2><label className="upload-area"><Upload size={20}/><span>Pilih foto dari perangkat</span><small>JPG, PNG atau WebP · Maksimal 2 MB</small><input type="file" accept="image/*" onChange={e=>loadPhoto(e.target.files?.[0])}/></label>{photo && <div className="photo-loaded"><img src={photo} alt="Foto pilihan"/><button type="button" onClick={()=>{setPhoto('');update('photoData','')}}>Hapus foto</button></div>}<p className="editor-hint">Foto ditampilkan sebagai referensi di panel preview. Penyimpanan foto permanen dan galeri akan ditambahkan pada tahap berikutnya.</p></div>
        <div className="editor-actions"><button className="save-button wide" onClick={saveDraft}><Save size={16}/> {saved ? 'Draft tersimpan' : 'Simpan draft'}</button><button className="preview-toggle" onClick={()=>setShowPreview(v=>!v)}><Eye size={16}/>{showPreview?'Sembunyikan preview':'Lihat preview'}</button>{saved && <p className="saved-note"><Check size={15}/> Draft tersimpan di perangkat ini.</p>}</div>
      </section>
      <section className={`editor-preview ${showPreview?'preview-mobile-visible':''}`}>
        <div className="preview-caption"><span>LIVE PREVIEW</span><small>Template {String(item.id).padStart(2,'0')} · {item.name}</small></div>
        {photo && <div className="editor-photo-preview"><img src={photo} alt="Foto utama undangan"/></div>}
        <div className="invitation-preview-wrap"><InvitationRenderer id={id} data={data}/></div>
        <p className="preview-footnote"><ExternalLink size={13}/> Preview ini belum menjadi link undangan publik.</p>
      </section>
    </div>
  </main>
}
