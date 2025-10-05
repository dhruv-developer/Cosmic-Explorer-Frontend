import { useEffect, useRef } from 'react';
import OpenSeadragon from 'openseadragon';
import { useViewerStore } from '@/stores/useViewerStore';

interface SpaceCanvasProps {
  datasetId: string;
  className?: string;
}

export const SpaceCanvas = ({ datasetId, className = '' }: SpaceCanvasProps) => {
  const viewerRef = useRef<HTMLDivElement>(null);
  const osdViewerRef = useRef<OpenSeadragon.Viewer | null>(null);
  const { setZoomLevel, setViewport } = useViewerStore();

  useEffect(() => {
    if (!viewerRef.current) return;

    // Initialize OpenSeadragon viewer
    const viewer = OpenSeadragon({
      element: viewerRef.current,
      prefixUrl: 'https://cdn.jsdelivr.net/npm/openseadragon@5.0/build/openseadragon/images/',
      tileSources: {
        height: 10000,
        width: 10000,
        tileSize: 256,
        tileOverlap: 0,
        minLevel: 8,
        getTileUrl: function (level: number, x: number, y: number) {
          return `/api/tiles/${datasetId}/${level}/${x}/${y}.jpg`;
        },
      } as any,
      showNavigationControl: false,
      showNavigator: false,
      animationTime: 0.5,
      blendTime: 0.1,
      constrainDuringPan: false,
      maxZoomPixelRatio: 2,
      minZoomLevel: 0.5,
      visibilityRatio: 1,
      zoomPerScroll: 1.2,
      gestureSettingsMouse: {
        clickToZoom: false,
        dblClickToZoom: true,
      },
    });

    // Track zoom changes
    viewer.addHandler('zoom', (event: any) => {
      setZoomLevel(event.zoom);
    });

    // Track viewport changes
    viewer.addHandler('viewport-change', () => {
      const bounds = viewer.viewport.getBounds();
      setViewport({
        x: bounds.x,
        y: bounds.y,
        width: bounds.width,
        height: bounds.height,
      });
    });

    osdViewerRef.current = viewer;

    return () => {
      viewer.destroy();
    };
  }, [datasetId, setZoomLevel, setViewport]);

  return (
    <div 
      ref={viewerRef} 
      className={`w-full h-full bg-black ${className}`}
      style={{ cursor: 'grab' }}
    />
  );
};
