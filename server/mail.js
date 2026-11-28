// E-mails da conta (Nodemailer por SMTP): confirmar o e-mail, definir/trocar senha e boas-vindas.
// Sem SMTP_HOST o e-mail não sai: o texto, com o link, aparece no terminal do servidor (desenvolvimento).
import nodemailer from 'nodemailer'

const ANTI_SCAM = 'O Budget App nunca liga, nunca manda mensagem no WhatsApp e nunca pede código, senha, PIN ou dados do banco. Se alguém pedir, é golpe.'

let transport = null
function getTransport() {
    if (!process.env.SMTP_HOST) return null
    if (!transport) {
        const port = Number(process.env.SMTP_PORT) || 587
        transport = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port,
            secure: port === 465,
            auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined
        })
    }
    return transport
}

function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]))
}

// Monta texto e HTML simples, com um botão e o aviso antigolpe no fim (RNF-12).
export function buildEmail({ name, intro, action, url, outro }) {
    const hello = name ? `Olá, ${name}!` : 'Olá!'
    const text = [hello, '', intro, '', url ? `${action}: ${url}` : null, outro ? `\n${outro}` : null, '', '—', ANTI_SCAM]
        .filter((line) => line !== null).join('\n')
    const button = url
        ? `<p style="margin:24px 0"><a href="${escapeHtml(url)}" style="background:#007A55;color:#ffffff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600;display:inline-block">${escapeHtml(action)}</a></p>
           <p style="font-size:13px;color:#4C4C56">Se o botão não abrir, copie este endereço no navegador:<br>${escapeHtml(url)}</p>`
        : ''
    const html = `<!doctype html><html lang="pt-BR"><body style="margin:0;background:#FAFAFB;font-family:Arial,Helvetica,sans-serif;color:#09090B">
<div style="max-width:520px;margin:0 auto;padding:24px">
<h1 style="font-size:20px;margin:0 0 16px">Budget App</h1>
<p style="font-size:16px">${escapeHtml(hello)}</p>
<p style="font-size:16px;line-height:1.5">${escapeHtml(intro)}</p>
${button}
${outro ? `<p style="font-size:16px;line-height:1.5">${escapeHtml(outro)}</p>` : ''}
<hr style="border:none;border-top:1px solid #E4E4E7;margin:24px 0">
<p style="font-size:13px;color:#4C4C56;line-height:1.5"><strong>${escapeHtml(ANTI_SCAM)}</strong></p>
</div></body></html>`
    return { text, html }
}

export async function sendMail({ to, subject, ...content }) {
    const { text, html } = buildEmail(content)
    const smtp = getTransport()
    if (!smtp) {
        console.log(`[mail] (sem SMTP_HOST, não enviado) Para: ${to}\nAssunto: ${subject}\n${text}\n`)
        return
    }
    try {
        await smtp.sendMail({ from: process.env.EMAIL_FROM || process.env.SMTP_USER, to, subject, text, html })
    } catch (error) {
        // O Better Auth só registra "Failed to run background task": aqui fica o motivo, sem segredos.
        console.error(`[mail] falhou (${error.code || error.name}${error.responseCode ? ` ${error.responseCode}` : ''}): ${error.message}`)
        throw error
    }
}

// Testa a conexão e o login no SMTP (usado por /api/health?smtp=1). Devolve só o código do problema.
export async function checkSmtp() {
    const smtp = getTransport()
    if (!smtp) return { ok: false, motivo: 'SMTP_HOST não definido' }
    try {
        await smtp.verify()
        return { ok: true }
    } catch (error) {
        const hints = {
            EAUTH: 'o Gmail recusou o usuário ou a senha de app (confira SMTP_USER e SMTP_PASS)',
            ETIMEDOUT: 'sem resposta do servidor SMTP (confira SMTP_HOST e SMTP_PORT)',
            ECONNECTION: 'não conectou ao servidor SMTP (confira SMTP_HOST e SMTP_PORT)',
            ESOCKET: 'erro de conexão segura (confira SMTP_PORT: 587)',
            EDNS: 'endereço do SMTP_HOST não encontrado'
        }
        return { ok: false, codigo: error.code || error.name, resposta: error.responseCode || null, motivo: hints[error.code] || 'erro ao conectar no SMTP' }
    }
}

export const emails = {
    verify: (user, url) => sendMail({
        to: user.email,
        subject: 'Confirme seu e-mail no Budget App',
        name: user.name,
        intro: 'Falta só um passo para usar sua conta: confirme que este e-mail é seu.',
        action: 'Confirmar meu e-mail',
        url,
        outro: 'O link vale por 1 hora. Se não foi você que criou a conta, ignore este e-mail.'
    }),
    resetPassword: (user, url) => sendMail({
        to: user.email,
        subject: 'Definir a senha do Budget App',
        name: user.name,
        intro: 'Recebemos um pedido para definir ou trocar a senha da sua conta.',
        action: 'Definir minha senha',
        url,
        outro: 'O link vale por 1 hora. Se não foi você, ignore: sua senha continua a mesma.'
    }),
    welcome: (user) => sendMail({
        to: user.email,
        subject: 'Boas-vindas ao Budget App',
        name: user.name,
        intro: 'Sua conta está pronta. Ela é opcional: o app continua funcionando no aparelho, mesmo sem internet.',
        outro: 'Seus lançamentos continuam guardados primeiro no seu aparelho.'
    })
}
