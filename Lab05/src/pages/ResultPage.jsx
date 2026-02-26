import { useResultsStore } from '../store/resultsStore'
import { useNavigate } from 'react-router-dom'


export default function ResultPage() {
    const results = useResultsStore(state => state.results)
    const navigate = useNavigate()


    return (
        <div className="page result">
            <h2>Таблиця результатів</h2>
            <table border="1" cellPadding="6">
                <thead>
                <tr>
                    <th>#</th>
                    <th>Очки</th>
                    <th>Дата</th>
                </tr>
                </thead>
                <tbody>
                {results.map((r, i) => (
                    <tr key={i}>
                        <td>{i + 1}</td>
                        <td>{r.score}</td>
                        <td>{r.date}</td>
                    </tr>
                ))}
                </tbody>
            </table>
            <button onClick={() => navigate('/')}>На старт</button>
        </div>
    )
}