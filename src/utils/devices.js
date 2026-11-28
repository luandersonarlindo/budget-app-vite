// "Aparelhos conectados" (etapa 6): descreve a sessão pelo navegador e sistema, em português.
export function describeUserAgent(ua) {
    const text = String(ua || '')
    if (!text) return 'Aparelho desconhecido'
    const browser =
        /Edg\//.test(text) ? 'Edge'
            : /SamsungBrowser\//.test(text) ? 'Samsung Internet'
                : /OPR\/|Opera/.test(text) ? 'Opera'
                    : /Firefox\//.test(text) ? 'Firefox'
                        : /Chrome\//.test(text) ? 'Chrome'
                            : /Safari\//.test(text) ? 'Safari'
                                : 'Navegador'
    const system =
        /Android/.test(text) ? 'Android'
            : /iPhone/.test(text) ? 'iPhone'
                : /iPad/.test(text) ? 'iPad'
                    : /Windows/.test(text) ? 'Windows'
                        : /Mac OS X|Macintosh/.test(text) ? 'Mac'
                            : /Linux/.test(text) ? 'Linux'
                                : null
    return system ? `${browser} no ${system}` : browser
}
