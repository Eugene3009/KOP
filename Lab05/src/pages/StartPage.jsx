import { useNavigate } from 'react-router-dom'
import SettingsForm from '../components/SettingsForm'
import styled from 'styled-components'


const Wrapper = styled.div`
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: #fff;


    h1 {
        margin-bottom: 24px;
    }


    button {
        margin-top: 16px;
        padding: 10px 20px;
        border-radius: 8px;
        border: none;
        cursor: pointer;
        font-weight: bold;
    }
`;


export default function StartPage() {
    const navigate = useNavigate()
    const userId = Date.now()


    return (
        <Wrapper>
            <h1>Platformer Mini</h1>
            <SettingsForm />
            <button onClick={() => navigate(`/game/${userId}`)}>Почати гру</button>
        </Wrapper>
    )
}