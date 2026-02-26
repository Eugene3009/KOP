import { createContext, useContext, useState, useEffect } from 'react'


const GameSettingsContext = createContext()


const defaultSettings = {
    difficulty: 'easy',
    speed: 1,
    elements: 3,
}


export function GameSettingsProvider({ children }) {
    const [settings, setSettings] = useState(() => {
        const saved = localStorage.getItem('game-settings')
        return saved ? JSON.parse(saved) : defaultSettings
    })


    useEffect(() => {
        localStorage.setItem('game-settings', JSON.stringify(settings))
    }, [settings])


    return (
        <GameSettingsContext.Provider value={{ settings, setSettings }}>
            {children}
        </GameSettingsContext.Provider>
    )
}


export const useGameSettings = () => useContext(GameSettingsContext)