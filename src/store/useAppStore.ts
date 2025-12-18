import { create } from 'zustand';

export interface AppState {
    selectedAppId: string | null;
    selectedNodeIds: string[];
    isMobileDrawerOpen: boolean;
    activeInspectorTab: 'details' | 'settings';
    setSelectedApp: (appId: string | null) => void;
    setSelectedNodes: (nodeIds: string[]) => void;
    toggleMobileDrawer: () => void;
    setActiveInspectorTab: (tab: 'details' | 'settings') => void;
}

export const useAppStore = create<AppState>((set) => ({
    selectedAppId: null,
    selectedNodeIds: [],
    isMobileDrawerOpen: false,
    activeInspectorTab: 'details',
    setSelectedApp: (appId) => set({ selectedAppId: appId }),
    setSelectedNodes: (nodeIds) => set({ selectedNodeIds: nodeIds }),
    toggleMobileDrawer: () => set((state) => ({ isMobileDrawerOpen: !state.isMobileDrawerOpen })),
    setActiveInspectorTab: (tab) => set({ activeInspectorTab: tab }),
}));
