import { useFormik } from 'formik'
import * as Yup from 'yup'
import { useGameSettings } from '../context/GameSettingsContext'


export default function SettingsForm() {
    const { settings, setSettings } = useGameSettings()


    const formik = useFormik({
        initialValues: settings,
        validationSchema: Yup.object({
            difficulty: Yup.string().required(),
            speed: Yup.number().min(1).max(5).required(),
            elements: Yup.number().min(1).max(10).required(),
        }),
        onSubmit: values => setSettings(values),
    })


    return (
        <form onSubmit={formik.handleSubmit}>
            <label>
                Складність
                <select name="difficulty" onChange={formik.handleChange} value={formik.values.difficulty}>
                    <option value="easy">Легка</option>
                    <option value="medium">Середня</option>
                    <option value="hard">Важка</option>
                </select>
            </label>


            <label>
                Швидкість
                <input type="number" name="speed" onChange={formik.handleChange} value={formik.values.speed} />
            </label>


            <label>
                Кількість елементів
                <input type="number" name="elements" onChange={formik.handleChange} value={formik.values.elements} />
            </label>


            <button type="submit">Зберегти</button>
        </form>
    )
}