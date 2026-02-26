export default function ResultPage({ onRestart }) {
    return (
        <div className="page result">
            <h2>Результати</h2>
            <p>Очки: ---</p>
            <button onClick={onRestart}>На старт</button>
        </div>
    )
}