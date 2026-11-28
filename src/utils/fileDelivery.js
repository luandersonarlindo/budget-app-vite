// Entregar um arquivo para a pessoa: no celular, o menu de compartilhar (WhatsApp, Drive, agenda);
// sem compartilhar (computador, ou quando o navegador recusa), baixa o arquivo.
//
// Dois cuidados que faltavam e faziam a cópia falhar no Chrome do Android:
// - o endereço do arquivo (blob:) só é apagado um minuto depois: apagar logo após o clique
//   cancelava o download no celular, que começa depois;
// - se o compartilhamento for recusado (ex.: NotAllowedError, quando criptografar a cópia demora
//   e o toque "expira", ou tipo de arquivo não aceito), cai no download em vez de dar erro.

const REVOKE_AFTER_MS = 60000

export function downloadFile(file, fileName = file.name) {
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = url
    link.download = fileName
    link.rel = 'noopener'
    link.style.display = 'none'
    document.body.appendChild(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), REVOKE_AFTER_MS)
}

// Devolve 'shared', 'downloaded' ou 'cancelled' (a pessoa fechou o menu de compartilhar).
export async function deliverFile(file, { title } = {}) {
    let canShare = false
    try {
        canShare = Boolean(navigator.canShare?.({ files: [file] }))
    } catch {
        canShare = false
    }
    if (canShare) {
        try {
            await navigator.share({ files: [file], title })
            return 'shared'
        } catch (error) {
            if (error?.name === 'AbortError') return 'cancelled'
            // recusado por outro motivo: segue para o download
        }
    }
    downloadFile(file)
    return 'downloaded'
}
