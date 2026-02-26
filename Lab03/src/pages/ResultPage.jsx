export default function ResultPage({ score, onRestart }) {
    return (
        <div className="page result">
            <h2>Результати</h2>
            <p>Очки: {score}</p>
            <button onClick={onRestart}>Грати знову</button>
        </div>
    )
}