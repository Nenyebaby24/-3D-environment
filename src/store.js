import { create } from 'zustand';

export const useStore = create((set) => ({
  activeId: null,
  totalInteractions: 0, // Ensure this starts at 0
  log: [],
  
  select: (id) => set((state) => ({
    activeId: id,
    // Increment the total count every time an object is clicked
    totalInteractions: state.totalInteractions + 1, 
    log: [id, ...state.log].slice(0, 5)
  })),

  reset: () => set({ 
    activeId: null, 
    totalInteractions: 0, 
    log: [] 
  }),
}));