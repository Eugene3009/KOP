import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import StartPage from './pages/StartPage'
import GamePage from './pages/GamePage'
import ResultPage from './pages/ResultPage'
import { GameSettingsProvider } from './context/GameSettingsContext'


export default function App() {
    return (
        <GameSettingsProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<StartPage />} />
                    <Route path="/game/:userId" element={<GamePage />} />
                    <Route path="/result/:userId" element={<ResultPage />} />
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </BrowserRouter>
        </GameSettingsProvider>
    )
}