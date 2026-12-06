import { useState } from 'react'

// Lembra a conta que acabou de ser paga, para a tela confirmar no mesmo lugar e oferecer "Desfazer"
// (crítica de 2026-12-05: o "Paguei" mudava a linha em silêncio). Sem prazo: a confirmação fica até o
// próximo "Paguei" ou até sair da tela. Antes sumia em 8 s, pouco para quem lê devagar (WCAG 2.2.1).
export default function useJustPaid() {
    return useState(null)
}
