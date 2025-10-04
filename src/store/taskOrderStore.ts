import { create } from 'zustand';

interface TaskOrderState {
	idOrder: number[];
	setInitialOrder: (ids: number[]) => void;
	move: (activeId: number, overId: number) => void;
}

export const useTaskOrderStore = create<TaskOrderState>((set) => ({
	idOrder: [],
	setInitialOrder: (ids) => set({ idOrder: ids }),
	move: (activeId, overId) =>
		set((state) => {
			const order = [...state.idOrder];
			const from = order.indexOf(activeId);
			const to = order.indexOf(overId);
			if (from === -1 || to === -1) return state;
			order.splice(to, 0, ...order.splice(from, 1));
			return { idOrder: order };
		})
}));