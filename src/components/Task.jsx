import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { toggleTask, editTask, deleteTask } from '../store/tasksSlice'
import './Task.css'

const Task = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editDescription, setEditDescription] = useState(task.description)
  const dispatch = useDispatch()

  const handleToggle = () => {
    dispatch(toggleTask(task.id))
  }

  const handleEdit = () => {
    if (isEditing && editDescription.trim()) {
      dispatch(editTask({ id: task.id, description: editDescription.trim() }))
    }
    setIsEditing(!isEditing)
  }

  const handleDelete = () => {
    dispatch(deleteTask(task.id))
  }

  const handleCancel = () => {
    setEditDescription(task.description)
    setIsEditing(false)
  }

  return (
    <div className={`task ${task.isDone ? 'task-done' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={handleToggle}
          className="task-checkbox"
        />
        
        {isEditing ? (
          <input
            type="text"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="task-edit-input"
            onKeyPress={(e) => {
              if (e.key === 'Enter') handleEdit()
              if (e.key === 'Escape') handleCancel()
            }}
            autoFocus
          />
        ) : (
          <span className={`task-description ${task.isDone ? 'task-completed' : ''}`}>
            {task.description}
          </span>
        )}
      </div>
      
      <div className="task-actions">
        {isEditing ? (
          <>
            <button onClick={handleEdit} className="save-button">
              Save
            </button>
            <button onClick={handleCancel} className="cancel-button">
              Cancel
            </button>
          </>
        ) : (
          <>
            <button onClick={handleEdit} className="edit-button">
              Edit
            </button>
            <button onClick={handleDelete} className="delete-button">
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default Task
