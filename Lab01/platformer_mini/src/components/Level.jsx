import Player from './Player'
import Obstacle from './Obstacle'
import Bonus from './Bonus'

export default function Level({ number }) {
    return (
        <div className="level">
            <h3>Рівень {number}</h3>
            <Player />
            <Obstacle />
            <Bonus />
        </div>
    )
}