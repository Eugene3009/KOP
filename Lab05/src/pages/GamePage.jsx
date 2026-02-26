import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import HUD from '../components/HUD'
import Level from '../components/Level'
import GameOverModal from '../components/GameOverModal'
import { useResultsStore } from '../store/resultsStore'
import styled from 'styled-components'

const GameWrapper = styled.div`
    min-height: 100vh;
    padding: 20px;
    background: #f4f6fb;

    button {
        margin-top: 16px;
        padding: 8px 16px;
        border-radius: 6px;
        border: none;
        cursor: pointer;
    }
`

export default function GamePage() {
    const { userId } = useParams()
    const navigate = useNavigate()

    const [score, setScore] = useState(0)
    const [gameOver, setGameOver] = useState(false)

    const addResult = useResultsStore(state => state.addResult)

    const finishGame = () => {
        addResult({
            score,
            date: new Date().toLocaleString(),
            userId,
        })
        setGameOver(true)
    }

    return (
        <GameWrapper>
            <HUD score={score} userId={userId} />

            <Level onCollect={() => setScore(s => s + 10)} />

            <button onClick={finishGame}>Завершити гру</button>

            {gameOver && (
                <GameOverModal
                    score={score}
                    onRestart={() => navigate(`/game/${userId}`)}
                    onNext={() => navigate(`/result/${userId}`)}
                />
            )}
        </GameWrapper>
    )
}