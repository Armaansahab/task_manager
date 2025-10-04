import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useMemo } from 'react';
import type { Task } from '../types/task';
import { useUiStore } from '../store/uiStore';
import { useTaskOrderStore } from '../store/taskOrderStore';
import { deleteTask } from '../api/tasks';
import { Link } from 'react-router-dom';

interface Props {
	tasks: Task[];
}

function priorityRank(p: Task['priority']): number {
	return p === 'High' ? 3 : p === 'Medium' ? 2 : 1;
}

function filterSort(tasks: Task[], search: string, status: string, sortBy: 'dueDate' | 'priority', dir: 'asc' | 'desc'): Task[] {
	const s = search.trim().toLowerCase();
	let list = tasks.filter((t) => {
		const matchesText = !s || t.title.toLowerCase().includes(s) || t.description.toLowerCase().includes(s);
		const matchesStatus = status === 'All' || t.status === status;
		return matchesText && matchesStatus;
	});
	list = list.sort((a, b) => {
		let cmp = 0;
		if (sortBy === 'dueDate') {
			cmp = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
		} else {
			cmp = priorityRank(a.priority) - priorityRank(b.priority);
		}
		return dir === 'asc' ? cmp : -cmp;
	});
	return list;
}

export default function TaskList({ tasks }: Props) {
	const { search, statusFilter, sortBy, sortDir } = useUiStore();
	const idOrder = useTaskOrderStore((s) => s.idOrder);
	const move = useTaskOrderStore((s) => s.move);

	const orderedTasks = useMemo(() => {
		const byId: Record<number, Task> = Object.fromEntries(tasks.map((t) => [t.id, t]));
		const inOrder = idOrder.map((id) => byId[id]).filter(Boolean);
		return filterSort(inOrder, search, statusFilter, sortBy, sortDir);
	}, [tasks, idOrder, search, statusFilter, sortBy, sortDir]);

	const sensors = useSensors(
		useSensor(PointerSensor),
		useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
	);

	return (
		<div className="rounded-lg border bg-slate-50 border-slate-200 dark:bg-gray-800 dark:border-gray-700">
			<DndContext
				collisionDetection={closestCenter}
				onDragEnd={(e) => {
					const { active, over } = e;
					if (!over || active.id === over.id) return;
					move(Number(active.id), Number(over.id));
				}}
				sensors={sensors}
			>
				<SortableContext items={orderedTasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
					<ul className="divide-y divide-slate-200 dark:divide-gray-700">
						{orderedTasks.map((t) => (
							<TaskRow key={t.id} task={t} />
						))}
					</ul>
				</SortableContext>
			</DndContext>
		</div>
	);
}

import { useSortable } from '@dnd-kit/sortable';
function TaskRow({ task }: { task: Task }) {
	const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });
	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
	};
	const due = new Date(task.dueDate);
	const overdue = task.status !== 'Completed' && due.getTime() < Date.now();
	
	const handleDelete = (e: React.MouseEvent) => {
		e.preventDefault();
		e.stopPropagation();
		deleteTask(task.id);
	};

	return (
		<li ref={setNodeRef} style={style} className={`flex items-center gap-3 p-3 hover:bg-slate-100 dark:hover:bg-gray-700 ${isDragging ? 'bg-amber-50 dark:bg-amber-900/20' : ''}`}>
			<div 
				{...attributes} 
				{...listeners} 
				className="w-2 h-6 rounded bg-gray-300 dark:bg-gray-600 cursor-grab active:cursor-grabbing"
			/>
			<div className="flex-1">
				<div className="flex items-center gap-2">
					<span className="font-medium">{task.title}</span>
					<span className={`text-xs px-2 py-0.5 rounded-full ${task.priority === 'High' ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300' : task.priority === 'Medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'}`}>{task.priority}</span>
					<span className={`text-xs px-2 py-0.5 rounded-full ${task.status === 'Completed' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' : task.status === 'In Progress' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'}`}>{task.status}</span>
				</div>
				<div className="text-sm opacity-80 line-clamp-1">{task.description}</div>
			</div>
			<div className="text-xs text-right">
				<div className={overdue ? '' : ''}>{due.toLocaleDateString()}</div>
				<div className="mt-1 flex gap-2">
					<Link to={`/tasks/${task.id}/edit`} className="underline text-blue-600">Edit</Link>
					<button 
						onClick={handleDelete}
						className="underline text-rose-600 hover:text-rose-800"
					>
						Delete
					</button>
				</div>
			</div>
		</li>
	);
}


