import { useGameState } from './hooks/useGameState'
import StartPage from './pages/StartPage'
import GamePage from './pages/GamePage'
import ResultPage from './pages/ResultPage'
import { GameSettingsProvider } from './context/GameSettingsContext'


export default function App() {
    const game = useGameState()


    return (
        <GameSettingsProvider>
            {game.page === 'start' && <StartPage onStart={game.startGame} />}
            {game.page === 'game' && (
                <GamePage
                    score={game.score}
                    setScore={game.setScore}
                    onFinish={game.finishGame}
                />
            )}
            {game.page === 'result' && (
                <ResultPage score={game.score} onRestart={game.startGame} />
            )}
        </GameSettingsProvider>
    )
}