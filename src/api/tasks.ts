import { api } from '../lib/axios';
import type { Task } from '../types/task';
import { useTaskStore } from '../store/taskStore';

export async function fetchTasks(): Promise<Task[]> {
	const { data } = await api.get<{ tasks: Task[] }>('');
	const tasks = data.tasks ?? [];
	
	useTaskStore.getState().loadTasks(tasks);
	
	return tasks;
}

export function createTask(taskData: Omit<Task, 'id' | 'order'>): void {
	useTaskStore.getState().addTask(taskData);
}

export function updateTask(id: number, updates: Partial<Task>): void {
	useTaskStore.getState().updateTask(id, updates);
}

export function deleteTask(id: number): void {
	useTaskStore.getState().deleteTask(id);
}

export function getTask(id: number): Task | undefined {
	return useTaskStore.getState().getTask(id);
}