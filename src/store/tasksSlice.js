import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  tasks: [],
  filter: 'all' // 'all', 'done', 'notDone'
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action) => {
      const newTask = {
        id: Date.now(), // Simple ID generation
        description: action.payload,
        isDone: false
      }
      state.tasks.push(newTask)
    },
    toggleTask: (state, action) => {
      const task = state.tasks.find(task => task.id === action.payload)
      if (task) {
        task.isDone = !task.isDone
      }
    },
    editTask: (state, action) => {
      const { id, description } = action.payload
      const task = state.tasks.find(task => task.id === id)
      if (task) {
        task.description = description
      }
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload)
    },
    setFilter: (state, action) => {
      state.filter = action.payload
    }
  }
})

export const { addTask, toggleTask, editTask, deleteTask, setFilter } = tasksSlice.actions

// Selectors
export const selectAllTasks = (state) => state.tasks.tasks
export const selectTasksByFilter = (state) => {
  const { tasks, filter } = state.tasks
  switch (filter) {
    case 'done':
      return tasks.filter(task => task.isDone)
    case 'notDone':
      return tasks.filter(task => !task.isDone)
    default:
      return tasks
  }
}
export const selectFilter = (state) => state.tasks.filter

export default tasksSlice.reducer
