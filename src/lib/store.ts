import { create } from 'zustand';

interface State {
    isFollowing: boolean;
    showConfetti: boolean;
    toast: {
        visible: boolean;
        message: string;
    };
    setFollowing: (status: boolean) => void;
    triggerConfetti: () => void;
    showToast: (message: string) => void;
    hideToast: () => void;
    selectedPost: null | any;
    isModalOpen: boolean;
    openModal: (post: any) => void;
    closeModal: () => void;
}

export const useStore = create<State>((set) => ({
    isFollowing: true,
    showConfetti: false,
    toast: {
        visible: false,
        message: '',
    },
    selectedPost: null,
    isModalOpen: false,
    setFollowing: (status) => set({ isFollowing: status }),
    triggerConfetti: () => {
        set({ showConfetti: true });
        setTimeout(() => set({ showConfetti: false }), 100); // Reset trigger quickly
    },
    showToast: (message) => {
        set({ toast: { visible: true, message } });
        setTimeout(() => set((state) => ({ toast: { ...state.toast, visible: false } })), 3000);
    },
    hideToast: () => set((state) => ({ toast: { ...state.toast, visible: false } })),
    openModal: (post) => set({ isModalOpen: true, selectedPost: post }),
    closeModal: () => set({ isModalOpen: false, selectedPost: null }),
}));
