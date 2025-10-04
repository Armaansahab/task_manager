import { create } from 'zustand';
import type { TaskStatus } from '../types/task';

type SortBy = 'dueDate' | 'priority';
type SortDir = 'asc' | 'desc';

interface UiState {
	search: string;
	statusFilter: TaskStatus | 'All';
	sortBy: SortBy;
	sortDir: SortDir;
	darkMode: boolean;
	setSearch: (v: string) => void;
	setStatusFilter: (v: UiState['statusFilter']) => void;
	setSortBy: (v: SortBy) => void;
	setSortDir: (v: SortDir) => void;
	toggleDarkMode: () => void;
}

export const useUiStore = create<UiState>((set) => ({
	search: '',
	statusFilter: 'All',
	sortBy: 'dueDate',
	sortDir: 'asc',
	darkMode: false,
	setSearch: (search) => set({ search }),
	setStatusFilter: (statusFilter) => set({ statusFilter }),
	setSortBy: (sortBy) => set({ sortBy }),
	setSortDir: (sortDir) => set({ sortDir }),
	toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode }))
}));