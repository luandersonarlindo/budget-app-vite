import { useLayoutEffect } from 'react'

// Animações da vitrine com o Anime.js, no modelo da VitrineAnimada do Formandos:
//   [data-hero]    entrada do topo, em sequência
//   [data-reveal]  aparece ao entrar na tela
//   [data-grupo]   os [data-item] de dentro aparecem em cascata
//   [data-barra]   barra que cresce até a largura em data-barra (%)
//   [data-linha]   linha que se desenha de cima para baixo
// O conteúdo já está completo na página: aqui só se acrescenta movimento.
// Quem pede "menos movimento" sai antes de baixar o Anime.js (o arquivo nem é carregado).
export function useShowcaseAnimation(rootRef) {
    useLayoutEffect(() => {
        const root = rootRef.current
        if (!root) return undefined
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined

        let cancelled = false
        let scope = null
        const observers = []
        const restore = []

        // Esconde antes da primeira pintura, para não piscar o conteúdo pronto e depois escondê-lo.
        const hide = (elements) => elements.forEach((element) => {
            element.style.opacity = '0'
            restore.push(() => {
                element.style.removeProperty('opacity')
                element.style.removeProperty('transform')
            })
        })
        const all = (selector) => Array.from(root.querySelectorAll(selector))
        hide(all('[data-hero], [data-reveal], [data-item]'))
        const bars = all('[data-barra]')
        bars.forEach((bar) => {
            bar.style.width = '0%'
            restore.push(() => { bar.style.width = `${bar.dataset.barra}%` })
        })
        const lines = all('[data-linha]')
        lines.forEach((line) => {
            line.style.transformOrigin = 'top'
            line.style.transform = 'scaleY(0)'
            restore.push(() => line.style.removeProperty('transform'))
        })
        const showAll = () => restore.forEach((fn) => fn())

        // Se o Anime.js demorar (rede lenta) ou falhar, mostra tudo sem animação.
        const safety = setTimeout(() => { if (!scope) showAll() }, 2500)

        import('animejs').then(({ animate, createScope, createTimeline, stagger }) => {
            if (cancelled) return
            clearTimeout(safety)
            const when = (target, run) => {
                const observer = new IntersectionObserver((entries) => {
                    if (!entries[0].isIntersecting) return
                    observer.disconnect()
                    run()
                }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' })
                observer.observe(target)
                observers.push(observer)
            }
            try {
                scope = createScope({ root }).add(() => {
                    createTimeline({ defaults: { ease: 'outExpo', duration: 900 } })
                        .add('[data-hero="selo"]', { opacity: [0, 1], translateY: [-16, 0] })
                        .add('[data-hero="palavra"]', { opacity: [0, 1], translateY: [40, 0], rotate: [4, 0], delay: stagger(70) }, '-=600')
                        .add('[data-hero="texto"]', { opacity: [0, 1], translateY: [24, 0] }, '-=500')
                        .add('[data-hero="botao"]', { opacity: [0, 1], translateY: [20, 0], scale: [0.92, 1], delay: stagger(90) }, '-=600')
                        .add('[data-hero="painel"]', { opacity: [0, 1], translateY: [48, 0], scale: [0.96, 1] }, '-=800')

                    all('[data-reveal]').forEach((target) => when(target, () =>
                        animate(target, { opacity: [0, 1], translateY: [32, 0], duration: 800, ease: 'outCubic' })))

                    all('[data-grupo]').forEach((group) => when(group, () =>
                        animate(group.querySelectorAll('[data-item]'), {
                            opacity: [0, 1], translateY: [36, 0], scale: [0.96, 1], duration: 700, delay: stagger(90), ease: 'outCubic'
                        })))

                    bars.forEach((bar) => when(bar, () =>
                        animate(bar, { width: ['0%', `${bar.dataset.barra}%`], duration: 1200, ease: 'outExpo', delay: Number(bar.dataset.atraso || 0) })))

                    lines.forEach((line) => when(line, () =>
                        animate(line, { scaleY: [0, 1], duration: 1400, ease: 'inOutQuad' })))
                })
            } catch (error) {
                console.error('Falha ao iniciar as animações da vitrine', error)
                showAll()
            }
        }).catch(() => showAll())

        return () => {
            cancelled = true
            clearTimeout(safety)
            observers.forEach((observer) => observer.disconnect())
            scope?.revert()
            showAll()
        }
    }, [rootRef])
}
