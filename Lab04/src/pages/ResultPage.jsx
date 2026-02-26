import { useParams, useNavigate } from 'react-router-dom'
import styled from 'styled-components'


const ResultWrapper = styled.div`
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: #1f2937;
    color: #fff;


    button {
        margin-top: 20px;
        padding: 10px 20px;
        border-radius: 8px;
        border: none;
        cursor: pointer;
    }
`;


export default function ResultPage() {
    const { userId } = useParams()
    const navigate = useNavigate()


    return (
        <ResultWrapper>
            <h2>Гра завершена</h2>
            <p>ID гравця: {userId}</p>
            <button onClick={() => navigate('/')}>На старт</button>
        </ResultWrapper>
    )
}