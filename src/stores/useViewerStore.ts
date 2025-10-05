import { create } from 'zustand';

interface ViewerState {
  currentDataset: string | null;
  zoomLevel: number;
  viewport: { x: number; y: number; width: number; height: number } | null;
  isLeftPanelOpen: boolean;
  isRightPanelOpen: boolean;
  isImmersiveMode: boolean;
  activeOverlays: string[];
  selectedDetections: string[];
  setCurrentDataset: (dataset: string) => void;
  setZoomLevel: (level: number) => void;
  setViewport: (viewport: { x: number; y: number; width: number; height: number }) => void;
  toggleLeftPanel: () => void;
  toggleRightPanel: () => void;
  toggleImmersiveMode: () => void;
  toggleOverlay: (overlayId: string) => void;
  setSelectedDetections: (detections: string[]) => void;
}

export const useViewerStore = create<ViewerState>((set) => ({
  currentDataset: null,
  zoomLevel: 1,
  viewport: null,
  isLeftPanelOpen: true,
  isRightPanelOpen: true,
  isImmersiveMode: false,
  activeOverlays: [],
  selectedDetections: [],
  setCurrentDataset: (dataset) => set({ currentDataset: dataset }),
  setZoomLevel: (level) => set({ zoomLevel: level }),
  setViewport: (viewport) => set({ viewport }),
  toggleLeftPanel: () => set((state) => ({ isLeftPanelOpen: !state.isLeftPanelOpen })),
  toggleRightPanel: () => set((state) => ({ isRightPanelOpen: !state.isRightPanelOpen })),
  toggleImmersiveMode: () => set((state) => ({ 
    isImmersiveMode: !state.isImmersiveMode,
    isLeftPanelOpen: state.isImmersiveMode ? true : false,
    isRightPanelOpen: state.isImmersiveMode ? true : false,
  })),
  toggleOverlay: (overlayId) => set((state) => ({
    activeOverlays: state.activeOverlays.includes(overlayId)
      ? state.activeOverlays.filter(id => id !== overlayId)
      : [...state.activeOverlays, overlayId]
  })),
  setSelectedDetections: (detections) => set({ selectedDetections: detections }),
}));
