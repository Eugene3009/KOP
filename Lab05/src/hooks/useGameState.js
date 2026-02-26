import { useState } from 'react'


export function useGameState() {
    const [page, setPage] = useState('start') // start | game | result
    const [score, setScore] = useState(0)
    const [level, setLevel] = useState(1)


    const startGame = () => {
        setScore(0)
        setLevel(1)
        setPage('game')
    }


    const finishGame = () => {
        setPage('result')
    }


    return {
        page,
        score,
        level,
        setScore,
        setLevel,
        startGame,
        finishGame,
        setPage,
    }
}