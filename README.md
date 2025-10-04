# Task Manager

A responsive task management application built with React, TypeScript, and Vite. This application allows users to create, edit, and manage tasks with features like drag-and-drop reordering, filtering, sorting, and dark mode support.

## Features

- Create, edit, and delete tasks
- Drag-and-drop task reordering
- Filter tasks by status
- Sort tasks by due date or priority
- Search tasks by title or description
- Task analytics (total, completed, overdue)
- Responsive design for all devices
- Dark mode support
- Form validation

## Tech Stack

- **Frontend Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **UI Components**: Material-UI
- **Form Handling**: React Hook Form with Yup validation
- **State Management**: Zustand
- **Routing**: React Router v7
- **HTTP Client**: Axios
- **Drag and Drop**: DnD Kit
- **Testing**: Vitest with React Testing Library

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone <repository-url>
   cd task_manager
   ```

2. Install dependencies
   ```bash
   npm install
   # or
   yarn
   ```

3. Start the development server
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
 npm run build
 # or
 yarn build
```

### Run Tests

```bash
npm run test
# or
yarn test
```

## Architecture

### Project Structure

```
src/
├── api/          # API service functions
├── assets/       # Static assets
├── components/   # Reusable UI components
├── lib/          # Utility libraries
├── pages/        # Page components
├── store/        # State management
├── test/         # Test setup
├── types/        # TypeScript type definitions
├── App.tsx       # Main application component
└── main.tsx      # Application entry point
```

### State Management

The application uses Zustand for state management, with three main stores:

1. **taskStore**: Manages the task data (CRUD operations)
2. **taskOrderStore**: Manages the order of tasks for drag-and-drop functionality
3. **uiStore**: Manages UI state like filters, sorting, and dark mode

### Data Flow

1. Tasks are fetched from a mock API endpoint using Axios
2. Task data is stored in the taskStore
3. UI components read from the stores and dispatch actions to update state
4. Changes to tasks are immediately reflected in the UI

### Component Architecture

- **App**: Main layout with header and dark mode toggle
- **Dashboard**: Main page showing analytics, filters, and task list
- **TaskFormPage**: Page for creating or editing tasks
- **TaskForm**: Form component with validation
- **TaskList**: Displays tasks with drag-and-drop functionality
- **FiltersBar**: Contains search, filter, and sort controls
- **AnalyticsBar**: Shows task statistics

### Routing

The application uses React Router v7 with the following routes:

- `/`: Dashboard page
- `/tasks/new`: Create new task
- `/tasks/:id/edit`: Edit existing task

## License

MIT
