import { useEffect, useRef } from 'react'
import { dropLayer, pushLayer } from '../utils/backStack'

// `depth`: quantos níveis a tela tem abertos agora (0 = a tela de baixo). `onBack` sobe um nível.
export default function useBackSteps(depth, onBack) {
    const callback = useRef(onBack)
    const mine = useRef([])
    useEffect(() => {
        callback.current = onBack
    })
    useEffect(() => {
        while (mine.current.length < depth) mine.current.push(pushLayer(() => callback.current()))
        while (mine.current.length > depth) dropLayer(mine.current.pop())
    }, [depth])
    useEffect(() => () => {
        while (mine.current.length) dropLayer(mine.current.pop())
    }, [])
}
