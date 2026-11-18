// Datas de lançamento são guardadas como texto 'AAAA-MM-DD' (formato do <input type="date">).
// Não usamos toISOString() porque ele converte para UTC e pode trocar o dia à noite.

export function todayISO() {
    const now = new Date()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    return `${now.getFullYear()}-${month}-${day}`
}

// Soma meses mantendo o dia; se o mês novo for mais curto, usa o último dia (31/01 -> 28/02).
export function addMonthsISO(iso, months) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso ?? null
    const [year, month, day] = iso.split('-').map(Number)
    const target = new Date(year, month - 1 + months, 1)
    const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate()
    const mm = String(target.getMonth() + 1).padStart(2, '0')
    const dd = String(Math.min(day, lastDay)).padStart(2, '0')
    return `${target.getFullYear()}-${mm}-${dd}`
}

export function formatDate(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return ''
    const [year, month, day] = iso.split('-')
    return `${day}/${month}/${year}`
}
