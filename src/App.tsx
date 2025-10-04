
import './App.css'
import { Outlet, Link } from 'react-router-dom';
import { useUiStore } from './store/uiStore';
import { Add, DarkMode, LightMode } from '@mui/icons-material';

export default function App() {
	const darkMode = useUiStore((s) => s.darkMode);
	const toggleDarkMode = useUiStore((s) => s.toggleDarkMode);
	return (
		<div className={"min-h-screen " + (darkMode ? 'dark bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900')}>
			<header className="p-4 border-b flex items-center gap-4 dark:border-gray-800">
				<Link to="/" className="font-semibold">Task Manager</Link>
				<div className="ml-auto flex items-center gap-4">
        <button 
						onClick={toggleDarkMode} 
						className="p-1 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
						title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
					>
						{darkMode ? (
							<LightMode className="w-5 h-5 text-yellow-500" />
						) : (
							<DarkMode className="w-5 h-5 text-gray-600" />
						)}
					</button>
          <Link 
						to="/tasks/new" 
						className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-sm hover:shadow-md"
					>
						<Add className="w-4 h-4" />
						Add Task
					</Link>
				</div>
			</header>
			<main>
				<Outlet />
			</main>
		</div>
	);
}