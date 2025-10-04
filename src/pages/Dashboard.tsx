import { useEffect } from 'react';
import { fetchTasks } from '../api/tasks';
import { useTaskStore } from '../store/taskStore';
import { useTaskOrderStore } from '../store/taskOrderStore';
import FiltersBar from '../components/FiltersBar';
import AnalyticsBar from '../components/AnalyticsBar';
import TaskList from '../components/TaskList';

export default function Dashboard() {
	const tasks = useTaskStore((s) => s.tasks);
	const isLoaded = useTaskStore((s) => s.isLoaded);
	const setInitialOrder = useTaskOrderStore((s) => s.setInitialOrder);

	useEffect(() => {
		if (!isLoaded) {
			(async () => {
				await fetchTasks();
			})();
		}
	}, [isLoaded]);

	useEffect(() => {
		if (tasks.length > 0) {
			setInitialOrder(tasks.sort((a,b)=>a.order-b.order).map(t => t.id));
		}
	}, [tasks, setInitialOrder]);

	return (
		<div className="p-4 space-y-4">
			<div className="flex items-center justify-between">
				<h1 className="text-xl font-semibold">Dashboard</h1>
			</div>
			<AnalyticsBar tasks={tasks} />
			<FiltersBar />
			<TaskList tasks={tasks} />
		</div>
	);
}