import { create } from 'zustand';
import type { Task } from '../types/task';

interface TaskStore {
	tasks: Task[];
	isLoaded: boolean;
	loadTasks: (tasks: Task[]) => void;
	addTask: (task: Omit<Task, 'id' | 'order'>) => void;
	updateTask: (id: number, updates: Partial<Task>) => void;
	deleteTask: (id: number) => void;
	getTask: (id: number) => Task | undefined;
}

export const useTaskStore = create<TaskStore>((set, get) => ({
	tasks: [],
	isLoaded: false,
	loadTasks: (tasks) => set({ tasks, isLoaded: true }),
	addTask: (taskData) => {
		const { tasks } = get();
		const newId = Math.max(0, ...tasks.map(t => t.id)) + 1;
		const newOrder = Math.max(0, ...tasks.map(t => t.order)) + 1;
		const newTask: Task = {
			...taskData,
			id: newId,
			order: newOrder
		};
		set({ tasks: [...tasks, newTask] });
	},
	updateTask: (id, updates) => {
		const { tasks } = get();
		set({
			tasks: tasks.map(task => 
				task.id === id ? { ...task, ...updates } : task
			)
		});
	},
	deleteTask: (id) => {
		const { tasks } = get();
		set({ tasks: tasks.filter(task => task.id !== id) });
	},
	getTask: (id) => {
		const { tasks } = get();
		return tasks.find(task => task.id === id);
	}
}));
