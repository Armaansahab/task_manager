import { useUiStore } from '../store/uiStore';
import type { TaskStatus } from '../types/task';

const statusOptions: Array<TaskStatus | 'All'> = ['All', 'Pending', 'In Progress', 'Completed'];

export default function FiltersBar() {
	const { search, statusFilter, sortBy, sortDir, setSearch, setStatusFilter, setSortBy, setSortDir } = useUiStore();

	return (
		<div className="flex flex-col gap-3 md:flex-row md:items-end md:gap-4">
			<div className="flex-1">
				<label htmlFor="search" className="text-sm block mb-1">Search</label>
				<input
					id="search"
					type="text"
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					placeholder="Search by title or description"
					className="w-full rounded border px-3 py-2 bg-slate-50 border-slate-300 dark:bg-gray-800 dark:border-gray-700"
				/>
			</div>
			<div>
				<label htmlFor="status" className="text-sm block mb-1">Status</label>
				<select
					id="status"
					value={statusFilter}
					onChange={(e) => setStatusFilter(e.target.value as any)}
					className="rounded border px-3 py-2 bg-slate-50 border-slate-300 dark:bg-gray-800 dark:border-gray-700"
				>
					{statusOptions.map((s) => (
						<option key={s} value={s}>{s}</option>
					))}
				</select>
			</div>
			<div>
				<label htmlFor="sortBy" className="text-sm block mb-1">Sort by</label>
				<select
					id="sortBy"
					value={sortBy}
					onChange={(e) => setSortBy(e.target.value as 'dueDate' | 'priority')}
					className="rounded border px-3 py-2 bg-slate-50 border-slate-300 dark:bg-gray-800 dark:border-gray-700"
				>
					<option value="dueDate">Due date</option>
					<option value="priority">Priority</option>
				</select>
			</div>
			<div>
				<label htmlFor="direction" className="text-sm block mb-1">Direction</label>
				<button
					id="direction"
					onClick={() => setSortDir(sortDir === 'asc' ? 'desc' : 'asc')}
					className="rounded border px-3 py-2 bg-slate-50 border-slate-300 hover:bg-slate-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700"
				>
					{sortDir === 'asc' ? 'Asc' : 'Desc'}
				</button>
			</div>
		</div>
	);
}


