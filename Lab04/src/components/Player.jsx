import { usePlayer } from '../hooks/usePlayer'


export default function Player() {
    const { position, moveLeft, moveRight, jump } = usePlayer()


    return (
        <div className="player">
            <p>Позиція: x={position.x}, y={position.y}</p>
            <button onClick={moveLeft}>←</button>
            <button onClick={moveRight}>→</button>
            <button onClick={jump}>↑</button>
        </div>
    )
}