import { createPortal } from 'react-dom'


export default function GameOverModal({ score, onRestart, onNext }) {
    return createPortal(
        <div className="modal-overlay">
            <div className="modal">
                <h2>Гру завершено</h2>
                <p>Ваш результат: {score}</p>
                <button onClick={onRestart}>Грати знову</button>
                <button onClick={onNext}>Наступний тур</button>
            </div>
        </div>,
        document.body
    )
}