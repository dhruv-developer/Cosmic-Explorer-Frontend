import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { SpaceCanvas } from '@/components/SpaceCanvas';
import { useViewerStore } from '@/stores/useViewerStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  Layers,
  Search,
  Eye,
  Grid3x3,
  Target,
  Share2,
  Download
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Slider } from '@/components/ui/slider';

const Explorer = () => {
  const { datasetId } = useParams<{ datasetId: string }>();
  const { 
    isLeftPanelOpen, 
    isRightPanelOpen, 
    isImmersiveMode,
    zoomLevel,
    toggleLeftPanel, 
    toggleRightPanel, 
    toggleImmersiveMode 
  } = useViewerStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBands, setSelectedBands] = useState<string[]>(['RGB']);

  if (!datasetId) {
    return <div>Dataset not found</div>;
  }

  const handleZoomIn = () => {
    // Zoom in logic (will be connected to OpenSeadragon)
    console.log('Zoom in');
  };

  const handleZoomOut = () => {
    // Zoom out logic
    console.log('Zoom out');
  };

  const handleSearch = () => {
    console.log('Searching:', searchQuery);
    // AI search logic will connect to backend
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {!isImmersiveMode && <Header />}
      
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Panel - Dataset Controls */}
        {isLeftPanelOpen && !isImmersiveMode && (
          <aside className="w-80 border-r border-border/40 bg-card/30 backdrop-blur flex flex-col">
            <ScrollArea className="flex-1">
              <div className="p-6 space-y-6">
                <div>
                  <h2 className="text-lg font-semibold mb-4">Dataset</h2>
                  <Card className="border-border/50">
                    <CardContent className="p-4 space-y-2">
                      <p className="font-medium">{datasetId.replace(/-/g, ' ').toUpperCase()}</p>
                      <p className="text-sm text-muted-foreground">10,000 × 10,000 px</p>
                      <p className="text-xs text-muted-foreground">Multi-band TIFF</p>
                    </CardContent>
                  </Card>
                </div>

                <Separator />

                <div>
                  <h3 className="text-sm font-semibold mb-3 flex items-center">
                    <Layers className="h-4 w-4 mr-2" />
                    Band Combinations
                  </h3>
                  <div className="space-y-2">
                    {['RGB', 'False Color', 'Infrared', 'Thermal'].map((band) => (
                      <Button
                        key={band}
                        variant={selectedBands.includes(band) ? 'default' : 'outline'}
                        size="sm"
                        className="w-full justify-start"
                        onClick={() => setSelectedBands([band])}
                      >
                        {band}
                      </Button>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-sm font-semibold mb-3 flex items-center">
                    <Eye className="h-4 w-4 mr-2" />
                    Visualization
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-muted-foreground mb-2 block">
                        Contrast
                      </label>
                      <Slider defaultValue={[50]} max={100} step={1} />
                    </div>
                    <div>
                      <label className="text-xs text-muted-foreground mb-2 block">
                        Brightness
                      </label>
                      <Slider defaultValue={[50]} max={100} step={1} />
                    </div>
                    <div>
                      <label className="text-xs text-muted-foreground mb-2 block">
                        Saturation
                      </label>
                      <Slider defaultValue={[50]} max={100} step={1} />
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-sm font-semibold mb-3 flex items-center">
                    <Grid3x3 className="h-4 w-4 mr-2" />
                    Overlays
                  </h3>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      Detections
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      Annotations
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      Grid Lines
                    </Button>
                  </div>
                </div>
              </div>
            </ScrollArea>
          </aside>
        )}

        {/* Main Canvas Area */}
        <main className="flex-1 flex flex-col bg-black relative">
          <div className="flex-1 relative">
            <SpaceCanvas datasetId={datasetId} className="w-full h-full" />
            
            {/* Minimap Navigator - bottom right, outside canvas visually */}
            {!isImmersiveMode && (
              <div className="absolute bottom-4 right-4 w-48 h-36 border-2 border-primary/30 rounded bg-black/80 backdrop-blur">
                <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">
                  Minimap
                </div>
              </div>
            )}
          </div>

          {/* Bottom Toolbar - Outside canvas */}
          {!isImmersiveMode && (
            <div className="h-16 border-t border-border/40 bg-card/95 backdrop-blur flex items-center justify-between px-6">
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="icon" onClick={handleZoomOut}>
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={handleZoomIn}>
                  <ZoomIn className="h-4 w-4" />
                </Button>
                <Separator orientation="vertical" className="h-6 mx-2" />
                <Button variant="outline" size="sm">1×</Button>
                <Button variant="outline" size="sm">2×</Button>
                <Button variant="outline" size="sm">4×</Button>
                <Button variant="outline" size="sm">8×</Button>
              </div>

              <div className="flex items-center space-x-4">
                <span className="text-sm text-muted-foreground">
                  Zoom: {zoomLevel.toFixed(2)}×
                </span>
                <Slider 
                  className="w-32" 
                  defaultValue={[1]} 
                  min={0.5} 
                  max={16} 
                  step={0.1} 
                />
              </div>

              <div className="flex items-center space-x-2">
                <Button variant="outline" size="icon">
                  <Target className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Share2 className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Download className="h-4 w-4" />
                </Button>
                <Separator orientation="vertical" className="h-6 mx-2" />
                <Button variant="outline" size="icon" onClick={toggleImmersiveMode}>
                  <Maximize2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </main>

        {/* Right Panel - Tools & Results */}
        {isRightPanelOpen && !isImmersiveMode && (
          <aside className="w-96 border-l border-border/40 bg-card/30 backdrop-blur flex flex-col">
            <ScrollArea className="flex-1">
              <div className="p-6 space-y-6">
                <div>
                  <h2 className="text-lg font-semibold mb-4 flex items-center">
                    <Search className="h-5 w-5 mr-2" />
                    AI Search
                  </h2>
                  <Card className="border-border/50">
                    <CardContent className="p-4 space-y-3">
                      <Input
                        placeholder="Ask: 'Show craters > 5km', 'Find bright spots'..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                      />
                      <Button onClick={handleSearch} className="w-full">
                        Analyze Region
                      </Button>
                      <p className="text-xs text-muted-foreground">
                        Natural language queries powered by VLM
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <Separator />

                <div>
                  <h3 className="text-sm font-semibold mb-3">Detections</h3>
                  <div className="space-y-2">
                    <Card className="border-border/50 hover-lift cursor-pointer">
                      <CardContent className="p-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium text-sm">Impact Crater</p>
                            <p className="text-xs text-muted-foreground">Confidence: 94%</p>
                          </div>
                          <Button variant="ghost" size="sm">
                            <Target className="h-3 w-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="border-border/50 hover-lift cursor-pointer">
                      <CardContent className="p-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium text-sm">Bright Anomaly</p>
                            <p className="text-xs text-muted-foreground">Confidence: 87%</p>
                          </div>
                          <Button variant="ghost" size="sm">
                            <Target className="h-3 w-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-sm font-semibold mb-3">Metadata</h3>
                  <Card className="border-border/50">
                    <CardContent className="p-4 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Resolution:</span>
                        <span className="font-medium">0.5 m/pixel</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Capture Date:</span>
                        <span className="font-medium">2024-03-15</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Sensor:</span>
                        <span className="font-medium">HiRISE</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Bands:</span>
                        <span className="font-medium">3 (RGB)</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Separator />

                <div>
                  <h3 className="text-sm font-semibold mb-3">Measurements</h3>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      Distance
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      Area
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      Angle
                    </Button>
                  </div>
                </div>
              </div>
            </ScrollArea>
          </aside>
        )}

        {/* Panel Toggle Buttons */}
        {!isImmersiveMode && (
          <>
            <Button
              variant="outline"
              size="icon"
              className="absolute left-0 top-1/2 -translate-y-1/2 rounded-r-lg rounded-l-none z-10"
              onClick={toggleLeftPanel}
            >
              {isLeftPanelOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="absolute right-0 top-1/2 -translate-y-1/2 rounded-l-lg rounded-r-none z-10"
              onClick={toggleRightPanel}
            >
              {isRightPanelOpen ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </Button>
          </>
        )}

        {/* Immersive Mode Exit Button */}
        {isImmersiveMode && (
          <Button
            variant="outline"
            className="absolute top-4 right-4 z-50"
            onClick={toggleImmersiveMode}
          >
            Exit Immersive Mode
          </Button>
        )}
      </div>
    </div>
  );
};

export default Explorer;
