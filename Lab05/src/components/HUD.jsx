import styled from 'styled-components'


const HudBar = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #ffffff;
    padding: 12px 16px;
    border-radius: 10px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
    margin-bottom: 20px;
`;


export default function HUD({ score, userId }) {
    return (
        <HudBar>
            <span>Гравець: {userId}</span>
            <span>Очки: {score}</span>
        </HudBar>
    )
}