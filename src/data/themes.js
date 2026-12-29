import { templates } from './templates'
// id tema = nomor tema × 100 + nomor varian (101–1020)
const T = (key,name,hue,motif,head,shape) => ({key,name,hue,motif,head,shape})
export const themes = [
  T('jawa','Adat Jawa',28,'M12 1C17 8 22 13 20 23H4C2 13 7 8 12 1Z','blangkon','Gunungan'),
  T('sunda','Adat Sunda',140,'M12 2C20 8 20 16 12 22C4 16 4 8 12 2Z','siger','Melati'),
  T('minang','Adat Minang',355,'M1 6C7 16 17 16 23 6L20 21H4Z','suntiang','Gonjong'),
  T('bali','Adat Bali',20,'M12 12C6 2 18 2 12 12C22 6 22 18 12 12C18 22 6 22 12 12C2 18 2 6 12 12Z','udeng','Kamboja'),
  T('batak','Adat Batak',5,'M12 1L23 12L12 23L1 12ZM12 7L7 12L12 17L17 12Z','udeng','Gorga'),
  T('bugis','Adat Bugis',300,'M12 2L22 12L12 22L2 12Z','siger','Lontara'),
  T('betawi','Adat Betawi',45,'M12 2L15 9L22 6L18 13L23 18L15 17L12 23L9 17L1 18L6 13L2 6L9 9Z','blangkon','Kembang Kelapa'),
  T('petal','Petal Dreamscape',345,'M12 2C22 8 18 20 12 22C6 20 2 8 12 2Z','','Kelopak'),
  T('islami','Islami',165,'M16 2A10 10 0 1 0 22 17A8 8 0 1 1 16 2Z','','Hilal'),
  T('celestial','Celestial Night',228,'M12 1L14 10L23 12L14 14L12 23L10 14L1 12L10 10Z','','Bintang'),
]
const names = ['Klasik','Keraton','Senja','Melati','Emas','Zamrud','Anggun','Malam','Sogan','Pualam','Mawar','Samudra','Kencana','Sage','Marun','Champagne','Lembayung','Jati','Mutiara','Purnama']
const shifts = [0,0,18,-18,40,130,-40,200,12,0,-30,200,15,100,-25,20,-80,5,170,-10]
export const variantsOf = key => {
  const n = themes.findIndex(t => t.key === key), t = themes[n]
  return names.map((name, v) => {
    const h = (t.hue + shifts[v] + 360) % 360, dark = v % 4 === 1 || v % 4 === 3 && v > 9
    return { id:(n+1)*100+v+1, name:`${t.shape} ${name}`, category:t.name, slug:'themed', tagline:`${t.name}, nuansa ${name}.`, palette:dark?'Nuansa gelap':'Nuansa terang',
      theme:t, frame:v%5, anim:['fall','rise','sway','twinkle'][Math.floor(v/5)],
      colors: dark ? {paper:`hsl(${h} 35% 12%)`,ink:`hsl(${h} 30% 92%)`,accent:'hsl(42 62% 62%)',muted:`hsl(${h} 20% 70%)`}
                   : {paper:`hsl(${h} 45% 95%)`,ink:`hsl(${h} 40% 20%)`,accent:`hsl(${h} 45% 42%)`,muted:`hsl(${h} 15% 40%)`} }
  })
}
const P = (n, kind, name, paper, ink, accent) => ({ id:1900+n, premium:kind, name, category:'Sinematik', slug:'premium p-'+kind, tagline:name, palette:'Animasi penuh', colors:{paper,ink,accent,muted:ink} })
export const premium = [
  P(1,'jawa','Wayang Gunungan','#f4e6c8','#3b2312','#a9762a'),
  P(2,'bali','Candi Senja Bali','#fdf0dd','#43241a','#b5562f'),
  P(3,'amplop','Amplop & Polaroid','#f6e4dd','#5c3b36','#a8505c'),
  P(4,'serial','Serial Cinta','#141414','#f2f2f2','#e5484d'),
  P(5,'chat','Obrolan Bahagia','#e8f1ea','#1d2b22','#2f8f5b'),
]
export function getTemplate(id) {
  const n = Number(id)
  if (n > 1900) return premium[n - 1901]
  if (n <= 20) return templates.find(t => t.id === n)
  const t = themes[Math.floor(n/100)-1]
  return t && variantsOf(t.key)[n % 100 - 1]
}
export const isWeddingId = id => Number(id) > 100 || [1,2,3,4,5,12,16,17].includes(Number(id))
