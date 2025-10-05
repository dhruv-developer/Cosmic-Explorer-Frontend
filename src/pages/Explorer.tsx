// import { useParams } from 'react-router-dom';
// import { useState } from 'react';
// import { Header } from '@/components/layout/Header';
// import { SpaceCanvas } from '@/components/SpaceCanvas';
// import { useViewerStore } from '@/stores/useViewerStore';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Separator } from '@/components/ui/separator';
// import { 
//   ChevronLeft, 
//   ChevronRight, 
//   ZoomIn, 
//   ZoomOut, 
//   Maximize2, 
//   Layers,
//   Search,
//   Eye,
//   Grid3x3,
//   Target,
//   Share2,
//   Download
// } from 'lucide-react';
// import { ScrollArea } from '@/components/ui/scroll-area';
// import { Slider } from '@/components/ui/slider';

// const Explorer = () => {
//   const { datasetId } = useParams<{ datasetId: string }>();
//   const { 
//     isLeftPanelOpen, 
//     isRightPanelOpen, 
//     isImmersiveMode,
//     zoomLevel,
//     toggleLeftPanel, 
//     toggleRightPanel, 
//     toggleImmersiveMode 
//   } = useViewerStore();

//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedBands, setSelectedBands] = useState<string[]>(['RGB']);

//   if (!datasetId) {
//     return <div>Dataset not found</div>;
//   }

//   const handleZoomIn = () => {
//     // Zoom in logic (will be connected to OpenSeadragon)
//     console.log('Zoom in');
//   };

//   const handleZoomOut = () => {
//     // Zoom out logic
//     console.log('Zoom out');
//   };

//   const handleSearch = () => {
//     console.log('Searching:', searchQuery);
//     // AI search logic will connect to backend
//   };

//   return (
//     <div className="h-screen flex flex-col overflow-hidden">
//       {!isImmersiveMode && <Header />}
      
//       <div className="flex-1 flex overflow-hidden relative">
//         {/* Left Panel - Dataset Controls */}
//         {isLeftPanelOpen && !isImmersiveMode && (
//           <aside className="w-80 border-r border-border/40 bg-card/30 backdrop-blur flex flex-col">
//             <ScrollArea className="flex-1">
//               <div className="p-6 space-y-6">
//                 <div>
//                   <h2 className="text-lg font-semibold mb-4">Dataset</h2>
//                   <Card className="border-border/50">
//                     <CardContent className="p-4 space-y-2">
//                       <p className="font-medium">{datasetId.replace(/-/g, ' ').toUpperCase()}</p>
//                       <p className="text-sm text-muted-foreground">10,000 × 10,000 px</p>
//                       <p className="text-xs text-muted-foreground">Multi-band TIFF</p>
//                     </CardContent>
//                   </Card>
//                 </div>

//                 <Separator />

//                 <div>
//                   <h3 className="text-sm font-semibold mb-3 flex items-center">
//                     <Layers className="h-4 w-4 mr-2" />
//                     Band Combinations
//                   </h3>
//                   <div className="space-y-2">
//                     {['RGB', 'False Color', 'Infrared', 'Thermal'].map((band) => (
//                       <Button
//                         key={band}
//                         variant={selectedBands.includes(band) ? 'default' : 'outline'}
//                         size="sm"
//                         className="w-full justify-start"
//                         onClick={() => setSelectedBands([band])}
//                       >
//                         {band}
//                       </Button>
//                     ))}
//                   </div>
//                 </div>

//                 <Separator />

//                 <div>
//                   <h3 className="text-sm font-semibold mb-3 flex items-center">
//                     <Eye className="h-4 w-4 mr-2" />
//                     Visualization
//                   </h3>
//                   <div className="space-y-4">
//                     <div>
//                       <label className="text-xs text-muted-foreground mb-2 block">
//                         Contrast
//                       </label>
//                       <Slider defaultValue={[50]} max={100} step={1} />
//                     </div>
//                     <div>
//                       <label className="text-xs text-muted-foreground mb-2 block">
//                         Brightness
//                       </label>
//                       <Slider defaultValue={[50]} max={100} step={1} />
//                     </div>
//                     <div>
//                       <label className="text-xs text-muted-foreground mb-2 block">
//                         Saturation
//                       </label>
//                       <Slider defaultValue={[50]} max={100} step={1} />
//                     </div>
//                   </div>
//                 </div>

//                 <Separator />

//                 <div>
//                   <h3 className="text-sm font-semibold mb-3 flex items-center">
//                     <Grid3x3 className="h-4 w-4 mr-2" />
//                     Overlays
//                   </h3>
//                   <div className="space-y-2">
//                     <Button variant="outline" size="sm" className="w-full justify-start">
//                       Detections
//                     </Button>
//                     <Button variant="outline" size="sm" className="w-full justify-start">
//                       Annotations
//                     </Button>
//                     <Button variant="outline" size="sm" className="w-full justify-start">
//                       Grid Lines
//                     </Button>
//                   </div>
//                 </div>
//               </div>
//             </ScrollArea>
//           </aside>
//         )}

//         {/* Main Canvas Area */}
//         <main className="flex-1 flex flex-col bg-black relative">
//           <div className="flex-1 relative">
//             <SpaceCanvas datasetId={datasetId} className="w-full h-full" />
            
//             {/* Minimap Navigator - bottom right, outside canvas visually */}
//             {!isImmersiveMode && (
//               <div className="absolute bottom-4 right-4 w-48 h-36 border-2 border-primary/30 rounded bg-black/80 backdrop-blur">
//                 <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">
//                   Minimap
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Bottom Toolbar - Outside canvas */}
//           {!isImmersiveMode && (
//             <div className="h-16 border-t border-border/40 bg-card/95 backdrop-blur flex items-center justify-between px-6">
//               <div className="flex items-center space-x-2">
//                 <Button variant="outline" size="icon" onClick={handleZoomOut}>
//                   <ZoomOut className="h-4 w-4" />
//                 </Button>
//                 <Button variant="outline" size="icon" onClick={handleZoomIn}>
//                   <ZoomIn className="h-4 w-4" />
//                 </Button>
//                 <Separator orientation="vertical" className="h-6 mx-2" />
//                 <Button variant="outline" size="sm">1×</Button>
//                 <Button variant="outline" size="sm">2×</Button>
//                 <Button variant="outline" size="sm">4×</Button>
//                 <Button variant="outline" size="sm">8×</Button>
//               </div>

//               <div className="flex items-center space-x-4">
//                 <span className="text-sm text-muted-foreground">
//                   Zoom: {zoomLevel.toFixed(2)}×
//                 </span>
//                 <Slider 
//                   className="w-32" 
//                   defaultValue={[1]} 
//                   min={0.5} 
//                   max={16} 
//                   step={0.1} 
//                 />
//               </div>

//               <div className="flex items-center space-x-2">
//                 <Button variant="outline" size="icon">
//                   <Target className="h-4 w-4" />
//                 </Button>
//                 <Button variant="outline" size="icon">
//                   <Share2 className="h-4 w-4" />
//                 </Button>
//                 <Button variant="outline" size="icon">
//                   <Download className="h-4 w-4" />
//                 </Button>
//                 <Separator orientation="vertical" className="h-6 mx-2" />
//                 <Button variant="outline" size="icon" onClick={toggleImmersiveMode}>
//                   <Maximize2 className="h-4 w-4" />
//                 </Button>
//               </div>
//             </div>
//           )}
//         </main>

//         {/* Right Panel - Tools & Results */}
//         {isRightPanelOpen && !isImmersiveMode && (
//           <aside className="w-96 border-l border-border/40 bg-card/30 backdrop-blur flex flex-col">
//             <ScrollArea className="flex-1">
//               <div className="p-6 space-y-6">
//                 <div>
//                   <h2 className="text-lg font-semibold mb-4 flex items-center">
//                     <Search className="h-5 w-5 mr-2" />
//                     AI Search
//                   </h2>
//                   <Card className="border-border/50">
//                     <CardContent className="p-4 space-y-3">
//                       <Input
//                         placeholder="Ask: 'Show craters > 5km', 'Find bright spots'..."
//                         value={searchQuery}
//                         onChange={(e) => setSearchQuery(e.target.value)}
//                         onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
//                       />
//                       <Button onClick={handleSearch} className="w-full">
//                         Analyze Region
//                       </Button>
//                       <p className="text-xs text-muted-foreground">
//                         Natural language queries powered by VLM
//                       </p>
//                     </CardContent>
//                   </Card>
//                 </div>

//                 <Separator />

//                 <div>
//                   <h3 className="text-sm font-semibold mb-3">Detections</h3>
//                   <div className="space-y-2">
//                     <Card className="border-border/50 hover-lift cursor-pointer">
//                       <CardContent className="p-3">
//                         <div className="flex justify-between items-start">
//                           <div>
//                             <p className="font-medium text-sm">Impact Crater</p>
//                             <p className="text-xs text-muted-foreground">Confidence: 94%</p>
//                           </div>
//                           <Button variant="ghost" size="sm">
//                             <Target className="h-3 w-3" />
//                           </Button>
//                         </div>
//                       </CardContent>
//                     </Card>
//                     <Card className="border-border/50 hover-lift cursor-pointer">
//                       <CardContent className="p-3">
//                         <div className="flex justify-between items-start">
//                           <div>
//                             <p className="font-medium text-sm">Bright Anomaly</p>
//                             <p className="text-xs text-muted-foreground">Confidence: 87%</p>
//                           </div>
//                           <Button variant="ghost" size="sm">
//                             <Target className="h-3 w-3" />
//                           </Button>
//                         </div>
//                       </CardContent>
//                     </Card>
//                   </div>
//                 </div>

//                 <Separator />

//                 <div>
//                   <h3 className="text-sm font-semibold mb-3">Metadata</h3>
//                   <Card className="border-border/50">
//                     <CardContent className="p-4 space-y-2 text-sm">
//                       <div className="flex justify-between">
//                         <span className="text-muted-foreground">Resolution:</span>
//                         <span className="font-medium">0.5 m/pixel</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-muted-foreground">Capture Date:</span>
//                         <span className="font-medium">2024-03-15</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-muted-foreground">Sensor:</span>
//                         <span className="font-medium">HiRISE</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-muted-foreground">Bands:</span>
//                         <span className="font-medium">3 (RGB)</span>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </div>

//                 <Separator />

//                 <div>
//                   <h3 className="text-sm font-semibold mb-3">Measurements</h3>
//                   <div className="space-y-2">
//                     <Button variant="outline" size="sm" className="w-full justify-start">
//                       Distance
//                     </Button>
//                     <Button variant="outline" size="sm" className="w-full justify-start">
//                       Area
//                     </Button>
//                     <Button variant="outline" size="sm" className="w-full justify-start">
//                       Angle
//                     </Button>
//                   </div>
//                 </div>
//               </div>
//             </ScrollArea>
//           </aside>
//         )}

//         {/* Panel Toggle Buttons */}
//         {!isImmersiveMode && (
//           <>
//             <Button
//               variant="outline"
//               size="icon"
//               className="absolute left-0 top-1/2 -translate-y-1/2 rounded-r-lg rounded-l-none z-10"
//               onClick={toggleLeftPanel}
//             >
//               {isLeftPanelOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
//             </Button>
//             <Button
//               variant="outline"
//               size="icon"
//               className="absolute right-0 top-1/2 -translate-y-1/2 rounded-l-lg rounded-r-none z-10"
//               onClick={toggleRightPanel}
//             >
//               {isRightPanelOpen ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
//             </Button>
//           </>
//         )}

//         {/* Immersive Mode Exit Button */}
//         {isImmersiveMode && (
//           <Button
//             variant="outline"
//             className="absolute top-4 right-4 z-50"
//             onClick={toggleImmersiveMode}
//           >
//             Exit Immersive Mode
//           </Button>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Explorer;

import { useParams } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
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
  Download,
  Loader2,
  Upload
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';

// Backend API base URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

interface ProcessedImages {
  original: string;
  zoomed: string;
  enhanced: string;
  super_resolution: string;
  ndvi: string;
  anomalies: string;
}

interface VLNResult {
  image_id: string;
  blip_caption: string;
  metadata_text: string;
  fusion_output: string;
  user_query?: {
    query: string;
    answer: string;
  };
}

const Explorer = () => {
  const { datasetId } = useParams<{ datasetId: string }>();
  const { toast } = useToast();
  const { 
    isLeftPanelOpen, 
    isRightPanelOpen, 
    isImmersiveMode,
    zoomLevel,
    setZoomLevel,
    toggleLeftPanel, 
    toggleRightPanel, 
    toggleImmersiveMode 
  } = useViewerStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBands, setSelectedBands] = useState<string[]>(['RGB']);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isVLNProcessing, setIsVLNProcessing] = useState(false);
  const [processedImages, setProcessedImages] = useState<ProcessedImages | null>(null);
  const [vlnResult, setVLNResult] = useState<VLNResult | null>(null);
  const [currentSessionId, setCurrentSessionId] = useState<string>('');
  const [currentImageType, setCurrentImageType] = useState<keyof ProcessedImages>('original');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [zoomFactor, setZoomFactor] = useState(0.8);
  const [manualZoom, setManualZoom] = useState('2'); // User sees 2x, backend gets 0.5
  const [fileSelected, setFileSelected] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Only set session ID, don't auto-load anything
    if (datasetId && datasetId !== 'hubble' && datasetId !== 'default') {
      setCurrentSessionId(datasetId);
    }
  }, [datasetId]);

  const handleFileSelect = (file: File) => {
    setUploadedFile(file);
    setFileSelected(true);
    toast({
      title: 'File Selected',
      description: `${file.name} - Set zoom factor and click Process`,
    });
  };

  const handleProcessTIFF = async () => {
    if (!uploadedFile) {
      toast({
        title: 'No File',
        description: 'Please select a TIFF file first.',
        variant: 'destructive',
      });
      return;
    }

    setIsProcessing(true);

    const formData = new FormData();
    formData.append('file', uploadedFile);
    formData.append('zoom_factor', zoomFactor.toString());

    try {
      const response = await fetch(`${API_BASE_URL}/process_tiff/`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Failed to process TIFF');

      const data = await response.json();
      setCurrentSessionId(data.session_id);
      
      // Convert relative URLs to absolute
      const images: ProcessedImages = {
        original: `${API_BASE_URL}${data.files.original}`,
        zoomed: `${API_BASE_URL}${data.files.zoomed}`,
        enhanced: `${API_BASE_URL}${data.files.enhanced}`,
        super_resolution: `${API_BASE_URL}${data.files.super_resolution}`,
        ndvi: `${API_BASE_URL}${data.files.ndvi}`,
        anomalies: `${API_BASE_URL}${data.files.anomalies}`,
      };
      
      setProcessedImages(images);
      setCurrentImageType('super_resolution'); // Default to SR view

      toast({
        title: 'Processing Complete!',
        description: 'All images have been processed and enhanced.',
      });

      // Auto-trigger VLN analysis on the super-resolution image
      await handleVLNAnalysis(uploadedFile);

    } catch (error) {
      console.error('Error processing TIFF:', error);
      toast({
        title: 'Processing Failed',
        description: 'Failed to process the TIFF file. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleVLNAnalysis = async (file?: File, query?: string) => {
    const fileToAnalyze = file || uploadedFile;
    if (!fileToAnalyze) {
      toast({
        title: 'No File',
        description: 'Please upload an image first.',
        variant: 'destructive',
      });
      return;
    }

    setIsVLNProcessing(true);

    const formData = new FormData();
    formData.append('file', fileToAnalyze);
    if (query || searchQuery) {
      formData.append('query', query || searchQuery);
    }

    try {
      const response = await fetch(`${API_BASE_URL}/vln_query/`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Failed to analyze image');

      const data: VLNResult = await response.json();
      setVLNResult(data);

      toast({
        title: 'Analysis Complete!',
        description: 'AI analysis has been completed.',
      });

    } catch (error) {
      console.error('Error analyzing image:', error);
      toast({
        title: 'Analysis Failed',
        description: 'Failed to analyze the image. Please check your API key.',
        variant: 'destructive',
      });
    } finally {
      setIsVLNProcessing(false);
    }
  };

  const handleZoomIn = () => {
    const newZoom = Math.min(zoomLevel * 1.5, 16);
    setZoomLevel(newZoom);
  };

  const handleZoomOut = () => {
    const newZoom = Math.max(zoomLevel / 1.5, 0.5);
    setZoomLevel(newZoom);
  };

  const handleZoomFactorChange = (value: number) => {
    setZoomFactor(value);
    // Update manual zoom display (inverse relationship)
    setManualZoom((1 / value).toFixed(1));
  };

  const handleManualZoomChange = (value: string) => {
    setManualZoom(value);
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue > 0) {
      // User enters 2x → backend gets 0.5
      // User enters 4x → backend gets 0.25
      const backendZoom = 1 / numValue;
      setZoomFactor(Math.max(0.1, Math.min(1.0, backendZoom)));
    }
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      toast({
        title: 'Empty Query',
        description: 'Please enter a search query.',
        variant: 'destructive',
      });
      return;
    }
    handleVLNAnalysis(undefined, searchQuery);
  };

  const handleDownloadImage = (imageUrl: string, filename: string) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadAll = () => {
    if (!processedImages) return;
    
    Object.entries(processedImages).forEach(([key, url]) => {
      handleDownloadImage(url, `${currentSessionId}_${key}.png`);
    });

    toast({
      title: 'Downloading',
      description: 'All images are being downloaded.',
    });
  };

  if (!datasetId || datasetId === 'hubble' || datasetId === 'default') {
    return (
      <div className="h-screen flex flex-col overflow-hidden">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <Card className="w-96">
            <CardHeader>
              <CardTitle>Upload TIFF Dataset</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Upload a TIFF file to begin exploration and analysis.
              </p>
              <div className="space-y-4">
                <input
                  type="file"
                  accept=".tif,.tiff"
                  onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                  className="hidden"
                  id="tiff-upload"
                  ref={fileInputRef}
                />
                <Button 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full"
                  variant="outline"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  {fileSelected ? uploadedFile?.name : 'Select TIFF File'}
                </Button>

                {fileSelected && (
                  <>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium mb-2 block">
                          Zoom Level (Manual Input)
                        </label>
                        <div className="flex items-center space-x-2">
                          <Input 
                            type="number"
                            value={manualZoom}
                            onChange={(e) => handleManualZoomChange(e.target.value)}
                            min="1"
                            max="10"
                            step="0.1"
                            className="flex-1"
                          />
                          <span className="text-sm text-muted-foreground">×</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          2× = zoom into center by half, 4× = quarter size, etc.
                        </p>
                      </div>

                      <div>
                        <label className="text-sm font-medium mb-2 block">
                          Zoom Factor (Slider): {zoomFactor.toFixed(2)}
                        </label>
                        <Slider 
                          value={[zoomFactor]} 
                          onValueChange={(v) => handleZoomFactorChange(v[0])}
                          min={0.1} 
                          max={1.0} 
                          step={0.01}
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                          Backend value: {zoomFactor.toFixed(2)} (lower = more zoom)
                        </p>
                      </div>
                    </div>

                    <Button 
                      onClick={handleProcessTIFF}
                      className="w-full"
                      disabled={isProcessing}
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        'Process TIFF'
                      )}
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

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
                      <p className="font-medium">{currentSessionId || datasetId.replace(/-/g, ' ').toUpperCase()}</p>
                      {processedImages && (
                        <>
                          <p className="text-sm text-muted-foreground">Processing: Complete</p>
                          <p className="text-xs text-muted-foreground">Multi-band TIFF Enhanced</p>
                        </>
                      )}
                    </CardContent>
                  </Card>
                </div>

                <Separator />

                <div>
                  <h3 className="text-sm font-semibold mb-3">Upload New TIFF</h3>
                  <div className="space-y-3">
                    <input
                      type="file"
                      accept=".tif,.tiff"
                      onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                      className="hidden"
                      id="tiff-upload-sidebar"
                      ref={fileInputRef}
                    />
                    <Button 
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full"
                      variant="outline"
                      disabled={isProcessing}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      {fileSelected ? uploadedFile?.name?.slice(0, 20) + '...' : 'Select File'}
                    </Button>

                    {fileSelected && !processedImages && (
                      <Button 
                        onClick={handleProcessTIFF}
                        className="w-full"
                        disabled={isProcessing}
                      >
                        {isProcessing ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Processing...
                          </>
                        ) : (
                          'Process TIFF'
                        )}
                      </Button>
                    )}
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-sm font-semibold mb-3">Zoom Factor (Pre-processing)</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-muted-foreground mb-2 block">
                        Manual Zoom Input
                      </label>
                      <div className="flex items-center space-x-2">
                        <Input 
                          type="number"
                          value={manualZoom}
                          onChange={(e) => handleManualZoomChange(e.target.value)}
                          min="1"
                          max="10"
                          step="0.1"
                          disabled={isProcessing}
                          className="flex-1"
                        />
                        <span className="text-xs text-muted-foreground">×</span>
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-xs text-muted-foreground mb-2 block">
                        Or use slider: {zoomFactor.toFixed(2)}
                      </label>
                      <Slider 
                        value={[zoomFactor]} 
                        onValueChange={(v) => handleZoomFactorChange(v[0])}
                        min={0.1} 
                        max={1.0} 
                        step={0.01}
                        disabled={isProcessing}
                      />
                    </div>
                    
                    <p className="text-xs text-muted-foreground">
                      {manualZoom}× zoom = {zoomFactor.toFixed(2)} backend factor
                    </p>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-sm font-semibold mb-3 flex items-center">
                    <Layers className="h-4 w-4 mr-2" />
                    Processed Views
                  </h3>
                  <div className="space-y-2">
                    {processedImages && Object.entries(processedImages).map(([key, url]) => (
                      <Button
                        key={key}
                        variant={currentImageType === key ? 'default' : 'outline'}
                        size="sm"
                        className="w-full justify-start"
                        onClick={() => setCurrentImageType(key as keyof ProcessedImages)}
                      >
                        {key.replace(/_/g, ' ').toUpperCase()}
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
              </div>
            </ScrollArea>
          </aside>
        )}

        {/* Main Canvas Area */}
        <main className="flex-1 flex flex-col bg-black relative">
          <div className="flex-1 relative">
            {processedImages && processedImages[currentImageType] ? (
              <div className="w-full h-full flex items-center justify-center overflow-hidden">
                <img 
                  src={processedImages[currentImageType]} 
                  alt={currentImageType}
                  className="max-w-full max-h-full object-contain"
                  style={{ 
                    transform: `scale(${zoomLevel})`,
                    transition: 'transform 0.2s ease-out'
                  }}
                />
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <Upload className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p>No image loaded. Upload a TIFF file to begin.</p>
                </div>
              </div>
            )}
            
            {/* Minimap Navigator */}
            {!isImmersiveMode && processedImages && (
              <div className="absolute bottom-4 right-4 w-48 h-36 border-2 border-primary/30 rounded bg-black/80 backdrop-blur overflow-hidden">
                <img 
                  src={processedImages.original} 
                  alt="minimap"
                  className="w-full h-full object-cover opacity-70"
                />
              </div>
            )}
          </div>

          {/* Bottom Toolbar */}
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
                <Button variant="outline" size="sm" onClick={() => setZoomLevel(1)}>1×</Button>
                <Button variant="outline" size="sm" onClick={() => setZoomLevel(2)}>2×</Button>
                <Button variant="outline" size="sm" onClick={() => setZoomLevel(4)}>4×</Button>
                <Button variant="outline" size="sm" onClick={() => setZoomLevel(8)}>8×</Button>
              </div>

              <div className="flex items-center space-x-4">
                <span className="text-sm text-muted-foreground">
                  Zoom: {zoomLevel.toFixed(2)}×
                </span>
                <Slider 
                  className="w-32" 
                  value={[zoomLevel]}
                  onValueChange={(v) => setZoomLevel(v[0])}
                  min={0.5} 
                  max={16} 
                  step={0.1} 
                />
              </div>

              <div className="flex items-center space-x-2">
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={handleDownloadAll}
                  disabled={!processedImages}
                >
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
                    AI Search (Claude Sonnet 4.5)
                  </h2>
                  <Card className="border-border/50">
                    <CardContent className="p-4 space-y-3">
                      <Input
                        placeholder="Ask: 'Show craters > 5km', 'Find bright spots'..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                        disabled={isVLNProcessing || !uploadedFile}
                      />
                      <Button 
                        onClick={handleSearch} 
                        className="w-full"
                        disabled={isVLNProcessing || !uploadedFile}
                      >
                        {isVLNProcessing ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Analyzing...
                          </>
                        ) : (
                          'Analyze Region'
                        )}
                      </Button>
                      <p className="text-xs text-muted-foreground">
                        Natural language queries powered by Claude & BLIP
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {vlnResult && (
                  <>
                    <Separator />
                    
                    <div>
                      <h3 className="text-sm font-semibold mb-3">AI Analysis Results</h3>
                      <Card className="border-border/50">
                        <CardContent className="p-4 space-y-3">
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">BLIP Caption:</p>
                            <p className="text-sm">{vlnResult.blip_caption}</p>
                          </div>
                          <Separator />
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Claude Analysis:</p>
                            <p className="text-sm whitespace-pre-wrap">{vlnResult.fusion_output}</p>
                          </div>
                          {vlnResult.user_query && (
                            <>
                              <Separator />
                              <div>
                                <p className="text-xs text-muted-foreground mb-1">Your Query:</p>
                                <p className="text-sm font-medium">{vlnResult.user_query.query}</p>
                                <p className="text-xs text-muted-foreground mt-2 mb-1">Answer:</p>
                                <p className="text-sm">{vlnResult.user_query.answer}</p>
                              </div>
                            </>
                          )}
                        </CardContent>
                      </Card>
                    </div>
                  </>
                )}

                <Separator />

                <div>
                  <h3 className="text-sm font-semibold mb-3">Image Metadata</h3>
                  <Card className="border-border/50">
                    <CardContent className="p-4 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Session ID:</span>
                        <span className="font-medium">{currentSessionId || 'N/A'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Current View:</span>
                        <span className="font-medium">{currentImageType.toUpperCase()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Zoom Level:</span>
                        <span className="font-medium">{zoomLevel.toFixed(2)}×</span>
                      </div>
                      {vlnResult && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">AI Status:</span>
                          <span className="font-medium text-green-500">Analyzed</span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                <Separator />

                <div>
                  <h3 className="text-sm font-semibold mb-3">Quick Actions</h3>
                  <div className="space-y-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full justify-start"
                      onClick={() => handleVLNAnalysis()}
                      disabled={!uploadedFile || isVLNProcessing}
                    >
                      Re-analyze with Claude
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full justify-start"
                      onClick={handleDownloadAll}
                      disabled={!processedImages}
                    >
                      Download All Images
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full justify-start"
                      onClick={() => setZoomLevel(1)}
                    >
                      Reset Zoom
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