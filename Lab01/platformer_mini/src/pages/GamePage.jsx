import Level from '../components/Level'
import HUD from '../components/HUD'

export default function GamePage({ onFinish }) {
    return (
        <div className="page game">
            <HUD />
            <Level number={1} />
            <Level number={2} />
            <button onClick={onFinish}>Завершити (плейсхолдер)</button>
        </div>
    )
}