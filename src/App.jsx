import AddTask from './components/AddTask'
import ListTask from './components/ListTask'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Redux ToDo Application</h1>
        <p>Manage your tasks with Redux state management</p>
      </header>
      
      <main className="app-main">
        <AddTask />
        <ListTask />
      </main>
    </div>
  )
}

export default App
