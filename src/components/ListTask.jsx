import { useSelector, useDispatch } from 'react-redux'
import { selectTasksByFilter, selectFilter, setFilter } from '../store/tasksSlice'
import Task from './Task'
import './ListTask.css'

const ListTask = () => {
  const tasks = useSelector(selectTasksByFilter)
  const currentFilter = useSelector(selectFilter)
  const dispatch = useDispatch()

  const handleFilterChange = (filter) => {
    dispatch(setFilter(filter))
  }

  return (
    <div className="list-task">
      <div className="filter-section">
        <h3>Filter Tasks</h3>
        <div className="filter-buttons">
          <button
            className={`filter-button ${currentFilter === 'all' ? 'active' : ''}`}
            onClick={() => handleFilterChange('all')}
          >
            All ({useSelector(state => state.tasks.tasks.length)})
          </button>
          <button
            className={`filter-button ${currentFilter === 'notDone' ? 'active' : ''}`}
            onClick={() => handleFilterChange('notDone')}
          >
            Not Done ({useSelector(state => state.tasks.tasks.filter(task => !task.isDone).length)})
          </button>
          <button
            className={`filter-button ${currentFilter === 'done' ? 'active' : ''}`}
            onClick={() => handleFilterChange('done')}
          >
            Done ({useSelector(state => state.tasks.tasks.filter(task => task.isDone).length)})
          </button>
        </div>
      </div>

      <div className="tasks-container">
        {tasks.length === 0 ? (
          <div className="no-tasks">
            <p>No tasks found for the current filter.</p>
          </div>
        ) : (
          <div className="tasks-list">
            {tasks.map(task => (
              <Task key={task.id} task={task} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ListTask
