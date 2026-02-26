import { create } from 'zustand'


export const useSettingsStore = create(set => ({
    difficulty: 'easy',
    speed: 1,
    elements: 3,


    setSettings: values => set(values),
}))