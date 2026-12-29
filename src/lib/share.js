const photoKeys = ['photoData','bridePhoto','groomPhoto','gallery']
export const safeUrl = u => /^https?:\/\//i.test(u || '') ? u : ''
export function shareLink(id, data) {
  const clean = Object.fromEntries(Object.entries(data).filter(([k, v]) => !photoKeys.includes(k) && v))
  const d = btoa(unescape(encodeURIComponent(JSON.stringify(clean))))
  return `${location.origin}${location.pathname}#/u/${id}?d=${encodeURIComponent(d)}`
}
export function readShared(d) {
  try { return JSON.parse(decodeURIComponent(escape(atob(d)))) } catch { return null }
}
export function compress(file, max = 900) {
  return new Promise((ok, fail) => {
    const img = new Image(), url = URL.createObjectURL(file)
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas')
      c.width = img.width * k; c.height = img.height * k
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg', .8))
    }
    img.onerror = fail; img.src = url
  })
}
