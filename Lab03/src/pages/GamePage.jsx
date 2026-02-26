import { useState } from 'react'
import HUD from '../components/HUD'
import Level from '../components/Level'
import GameOverModal from '../components/GameOverModal'


export default function GamePage({ score, setScore, onFinish }) {
    const [gameOver, setGameOver] = useState(false)


    return (
        <div className="page game">
            <HUD score={score} />
            <Level onCollect={() => setScore(s => s + 10)} />
            <button onClick={() => setGameOver(true)}>Завершити гру</button>


            {gameOver && (
                <GameOverModal
                    score={score}
                    onRestart={() => window.location.reload()}
                    onNext={onFinish}
                />
            )}
        </div>
    )
}