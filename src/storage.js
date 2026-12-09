// localStorage puede no estar disponible (modo privado, iframes): se protege con try/catch
export const load = (key, fallback) => {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch { return fallback }
}
export const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* sin persistencia */ } }
export const remove = (key) => { try { localStorage.removeItem(key) } catch { /* nada */ } }
