import Level from '../components/Level'
import HUD from '../components/HUD'


export default function GamePage({ level, score, setScore, onFinish }) {
    return (
        <div className="page game">
            <HUD score={score} />
            <Level number={level} onCollect={() => setScore(s => s + 10)} />
            <button onClick={onFinish}>Завершити рівень</button>
        </div>
    )
}