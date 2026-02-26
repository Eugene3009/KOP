import SettingsForm from '../components/SettingsForm'


export default function StartPage({ onStart }) {
    return (
        <div className="page start">
            <h1>Platformer Mini</h1>
            <SettingsForm />
            <button onClick={onStart}>Почати гру</button>
        </div>
    )
}