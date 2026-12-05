import { useEffect, useState } from 'react'

// Lembra a conta que acabou de ser paga por alguns segundos, para a tela confirmar no mesmo lugar
// e oferecer "Desfazer" (crítica de 2026-12-05: o "Paguei" mudava a linha em silêncio).
export default function useJustPaid(ms = 8000) {
    const [justPaid, setJustPaid] = useState(null)
    useEffect(() => {
        if (!justPaid) return undefined
        const timer = setTimeout(() => setJustPaid(null), ms)
        return () => clearTimeout(timer)
    }, [justPaid, ms])
    return [justPaid, setJustPaid]
}
