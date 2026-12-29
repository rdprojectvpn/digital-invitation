const KEY = 'invitestudio-demo-user'
export function getUser(){ try { return JSON.parse(localStorage.getItem(KEY) || 'null') } catch { return null } }
export function setUser(user){ localStorage.setItem(KEY, JSON.stringify(user)) }
export function clearUser(){ localStorage.removeItem(KEY) }
export function getDrafts(){ try { return JSON.parse(localStorage.getItem('invitestudio-drafts') || '[]') } catch { return [] } }
export function saveDraftRecord(record){ const all=getDrafts(); const next=[record,...all.filter(x=>x.key!==record.key)]; localStorage.setItem('invitestudio-drafts',JSON.stringify(next)); return next }
