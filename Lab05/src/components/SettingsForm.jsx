import { useFormik } from 'formik'
import * as Yup from 'yup'
import { useSettingsStore } from '../store/settingsStore'


export default function SettingsForm() {
    const { difficulty, speed, elements, setSettings } = useSettingsStore()


    const formik = useFormik({
        initialValues: { difficulty, speed, elements },
        validationSchema: Yup.object({
            difficulty: Yup.string().required(),
            speed: Yup.number().min(1).max(5).required(),
            elements: Yup.number().min(1).max(10).required(),
        }),
        onSubmit: values => setSettings(values),
    })


    return (
        <form onSubmit={formik.handleSubmit}>
            <select name="difficulty" value={formik.values.difficulty} onChange={formik.handleChange}>
                <option value="easy">Легка</option>
                <option value="medium">Середня</option>
                <option value="hard">Важка</option>
            </select>


            <input name="speed" type="number" value={formik.values.speed} onChange={formik.handleChange} />
            <input name="elements" type="number" value={formik.values.elements} onChange={formik.handleChange} />


            <button type="submit">Зберегти</button>
        </form>
    )
}