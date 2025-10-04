import type { Task } from '../types/task';

interface Props {
	tasks: Task[];
}

function isOverdue(task: Task): boolean {
	return task.status !== 'Completed' && new Date(task.dueDate).getTime() < Date.now();
}

export default function AnalyticsBar({ tasks }: Props) {
	const total = tasks.length;
	const completed = tasks.filter((t) => t.status === 'Completed').length;
	const overdue = tasks.filter(isOverdue).length;

	return (
		<div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
			<div className="rounded-lg border p-4 bg-blue-50 border-blue-200 dark:bg-gray-800 dark:border-gray-700">
				<div className="text-xs opacity-70">Total</div>
				<div className="text-2xl font-semibold">{total}</div>
			</div>
			<div className="rounded-lg border p-4 bg-emerald-50 border-emerald-200 dark:bg-gray-800 dark:border-gray-700">
				<div className="text-xs opacity-70">Completed</div>
				<div className="text-2xl font-semibold text-emerald-600">{completed}</div>
			</div>
			<div className="rounded-lg border p-4 bg-rose-50 border-rose-200 dark:bg-gray-800 dark:border-gray-700">
				<div className="text-xs opacity-70">Overdue</div>
				<div className="text-2xl font-semibold text-rose-600">{overdue}</div>
			</div>
		</div>
	);
}


