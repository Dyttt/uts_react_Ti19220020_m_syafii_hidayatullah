import { createSlice } from '@reduxjs/toolkit'

const initialState = [
  { id: 1, title: "Belajar React", category: "Kuliah", completed: false },
  { id: 2, title: "Belanja ke supermarket", category: "Pribadi", completed: true },
]

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.push({ id: Date.now(), ...action.payload, completed: false })
    },
    toggleTask: (state, action) => {
      const task = state.find(t => t.id === action.payload)
      if (task) task.completed = !task.completed
    },
    deleteTask: (state, action) => {
      return state.filter(t => t.id !== action.payload)
    },
  },
})

export const { addTask, toggleTask, deleteTask } = taskSlice.actions
export default taskSlice.reducer
