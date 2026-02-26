export default function Bonus({ onCollect }) {
    return (
        <div className="bonus">
            <button onClick={onCollect}>Зібрати бонус</button>
        </div>
    )
}