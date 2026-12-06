// Trilha de auditoria: o que aconteceu com a conta, sem conteúdo dos lançamentos (que nem é legível).
// Ações: conta_apagada, codigo_recuperacao_criado, codigo_aparelho_criado, codigo_usado, codigo_apagado,
// espaco_criado, espaco_apagado, convite_criado, convite_aceito, saiu_do_espaco, pessoa_removida, chave_trocada.
// Falhar ao registrar não impede a ação da pessoa: só fica no log.
import { query } from './db.js'

export async function audit(userId, acao, detalhes = {}) {
    try {
        await query('INSERT INTO auditoria (user_id, acao, detalhes) VALUES ($1, $2, $3)', [userId, acao, JSON.stringify(detalhes)])
    } catch (error) {
        console.error('[auditoria]', acao, error.message)
    }
}
