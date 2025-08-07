# Redux ToDo Application

A modern ToDo application built with React, Redux Toolkit, and Vite. This project demonstrates global state management using Redux with a clean, responsive user interface for task management.

## 🚀 Features

- ✅ **Add Tasks** - Create new tasks with descriptions
- ✅ **Toggle Completion** - Mark tasks as done/undone with checkboxes
- ✅ **Edit Tasks** - Inline editing of task descriptions
- ✅ **Delete Tasks** - Remove tasks permanently
- ✅ **Filter Tasks** - View all tasks, completed tasks, or pending tasks
- ✅ **Task Counters** - Real-time count of tasks in each category
- ✅ **Responsive Design** - Works on desktop and mobile devices
- ✅ **Redux State Management** - Centralized state with Redux Toolkit

## 🛠️ Tech Stack

- **React 19** - UI library
- **Redux Toolkit** - State management
- **React-Redux** - React bindings for Redux
- **Vite** - Build tool and development server
- **CSS3** - Styling with modern features
- **ESLint** - Code linting

## 📁 Project Structure

```
src/
├── components/
│   ├── AddTask.jsx          # Component for adding new tasks
│   ├── AddTask.css          # Styles for AddTask component
│   ├── Task.jsx             # Individual task component
│   ├── Task.css             # Styles for Task component
│   ├── ListTask.jsx         # Component for displaying task list
│   └── ListTask.css         # Styles for ListTask component
├── store/
│   ├── store.js             # Redux store configuration
│   └── tasksSlice.js        # Tasks slice with reducers and selectors
├── App.jsx                  # Main application component
├── App.css                  # Global application styles
├── main.jsx                 # Application entry point
└── index.css                # Global CSS styles
```

## 🎯 Redux State Structure

### Task Object
Each task has the following structure:
```javascript
{
  id: number,           // Unique identifier (timestamp)
  description: string,  // Task description
  isDone: boolean      // Completion status
}
```

### Redux Actions
- `addTask(description)` - Add a new task
- `toggleTask(taskId)` - Toggle task completion status
- `editTask({id, description})` - Edit task description
- `deleteTask(taskId)` - Delete a task
- `setFilter(filter)` - Set task filter ('all', 'done', 'notDone')

### Selectors
- `selectAllTasks` - Get all tasks
- `selectTasksByFilter` - Get filtered tasks based on current filter
- `selectFilter` - Get current filter setting

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd redux-react
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Component Overview

### AddTask Component
- Form with input field for task description
- Dispatches `addTask` action to Redux store
- Clears input after successful submission

### Task Component
- Displays individual task with checkbox and description
- Supports inline editing with save/cancel functionality
- Toggle completion status and delete functionality
- Visual feedback for completed tasks (strikethrough)

### ListTask Component
- Renders filtered list of tasks
- Filter buttons for different task views
- Displays task counts for each filter
- Shows "No tasks found" message when list is empty

## 🔧 Customization

### Adding New Features
1. Add new actions to `src/store/tasksSlice.js`
2. Create new selectors if needed
3. Update components to use new actions
4. Add corresponding UI elements and styles

### Styling
- Modify CSS files in `src/components/` for component-specific styles
- Update `src/App.css` for global application styles
- The app uses a purple gradient background with modern card-based design

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Redux Toolkit for simplified Redux usage
- Vite for fast development experience
- React team for the amazing library
