import StartPage from './pages/StartPage'
import GamePage from './pages/GamePage'
import ResultPage from './pages/ResultPage'
import { useGameState } from './hooks/useGameState'


export default function App() {
    const game = useGameState()


    if (game.page === 'start') {
        return <StartPage onStart={game.startGame} />
    }


    if (game.page === 'game') {
        return (
            <GamePage
                level={game.level}
                score={game.score}
                setScore={game.setScore}
                onFinish={game.finishGame}
            />
        )
    }


    if (game.page === 'result') {
        return <ResultPage score={game.score} onRestart={game.startGame} />
    }
}