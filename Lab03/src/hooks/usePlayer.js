import { useState } from 'react'


export function usePlayer() {
    const [position, setPosition] = useState({ x: 0, y: 0 })


    const moveLeft = () => setPosition(p => ({ ...p, x: p.x - 1 }))
    const moveRight = () => setPosition(p => ({ ...p, x: p.x + 1 }))
    const jump = () => setPosition(p => ({ ...p, y: p.y + 1 }))


    return { position, moveLeft, moveRight, jump }
}