import Player from './Player'
import Bonus from './Bonus'


export default function Level({ number, onCollect }) {
    return (
        <div className="level">
            <h3>Рівень {number}</h3>
            <Player />
            <Bonus onCollect={onCollect} />
        </div>
    )
}