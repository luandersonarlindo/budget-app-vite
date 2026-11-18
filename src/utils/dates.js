// Datas de lançamento são guardadas como texto 'AAAA-MM-DD' (formato do <input type="date">).
// Não usamos toISOString() porque ele converte para UTC e pode trocar o dia à noite.

export function todayISO() {
    const now = new Date()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    return `${now.getFullYear()}-${month}-${day}`
}

export function formatDate(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return ''
    const [year, month, day] = iso.split('-')
    return `${day}/${month}/${year}`
}
