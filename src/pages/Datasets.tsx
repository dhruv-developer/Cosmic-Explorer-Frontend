import { Link } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, ArrowRight, Upload } from 'lucide-react';
import marsImage from '@/assets/dataset-mars.jpg';
import earthImage from '@/assets/dataset-earth.jpg';
import nebulaImage from '@/assets/dataset-nebula.jpg';

const Datasets = () => {
  const datasets = [
    {
      id: 'hubble-deep-field',
      name: 'Hubble Deep Field',
      description: 'Ultra-deep space imagery revealing thousands of distant galaxies across billions of light-years',
      image: nebulaImage,
      missions: ['Hubble Space Telescope'],
      bands: 3,
      resolution: '0.05 arcsec/pixel',
      size: '10,000 × 10,000 px',
      format: 'Multi-band TIFF',
      updated: '2024-03-15',
    },
    {
      id: 'mars-surface',
      name: 'Mars Curiosity Panorama',
      description: 'High-resolution terrain data from Gale Crater captured by Mars Curiosity rover',
      image: marsImage,
      missions: ['Mars 2020', 'Curiosity'],
      bands: 13,
      resolution: '0.5 m/pixel',
      size: '25,000 × 15,000 px',
      format: 'Multi-band TIFF',
      updated: '2024-03-10',
    },
    {
      id: 'earth-observation',
      name: 'Earth Multi-Spectral',
      description: 'Multi-spectral Earth imagery for climate and environmental analysis from Landsat missions',
      image: earthImage,
      missions: ['Landsat 8', 'Sentinel-2'],
      bands: 11,
      resolution: '10 m/pixel',
      size: '30,000 × 30,000 px',
      format: 'Multi-band GeoTIFF',
      updated: '2024-03-20',
    },
    {
      id: 'iss-earth-view',
      name: 'ISS Earth Observation',
      description: 'High-resolution Earth imagery captured from the International Space Station',
      image: earthImage,
      missions: ['ISS HDEV'],
      bands: 3,
      resolution: '2 m/pixel',
      size: '15,000 × 12,000 px',
      format: 'RGB TIFF',
      updated: '2024-03-18',
    },
    {
      id: 'lunar-surface',
      name: 'Lunar Reconnaissance',
      description: 'Detailed Moon surface mapping from Lunar Reconnaissance Orbiter',
      image: marsImage,
      missions: ['LRO'],
      bands: 7,
      resolution: '0.5 m/pixel',
      size: '40,000 × 40,000 px',
      format: 'Multi-band TIFF',
      updated: '2024-03-12',
    },
    {
      id: 'jupiter-juno',
      name: 'Jupiter Close-ups',
      description: 'Close-up imagery of Jupiter atmosphere and storms from Juno mission',
      image: nebulaImage,
      missions: ['Juno'],
      bands: 4,
      resolution: 'Variable',
      size: '8,000 × 8,000 px',
      format: 'RGB TIFF',
      updated: '2024-03-08',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12">
        <div className="container">
          {/* Header Section */}
          <div className="space-y-6 mb-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-4xl font-bold tracking-tighter mb-2">Dataset Library</h1>
                <p className="text-xl text-muted-foreground">
                  Explore curated collections from leading space missions
                </p>
              </div>
              <Button className="w-fit">
                <Upload className="mr-2 h-4 w-4" />
                Upload Dataset
              </Button>
            </div>

            {/* Search */}
            <div className="relative max-w-xl">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search datasets by name, mission, or type..." 
                className="pl-10"
              />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="border-border/50">
                <CardContent className="p-4">
                  <p className="text-2xl font-bold text-primary">{datasets.length}</p>
                  <p className="text-sm text-muted-foreground">Total Datasets</p>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-4">
                  <p className="text-2xl font-bold text-primary">15</p>
                  <p className="text-sm text-muted-foreground">Missions</p>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-4">
                  <p className="text-2xl font-bold text-primary">2.4 TB</p>
                  <p className="text-sm text-muted-foreground">Total Data</p>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-4">
                  <p className="text-2xl font-bold text-primary">98.2%</p>
                  <p className="text-sm text-muted-foreground">Availability</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Datasets Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {datasets.map((dataset) => (
              <Card key={dataset.id} className="border-border/50 overflow-hidden hover-lift group">
                <div className="relative overflow-hidden h-48">
                  <img 
                    src={dataset.image} 
                    alt={dataset.name}
                    className="w-full h-full object-cover smooth-transition group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  <div className="absolute top-3 right-3 flex gap-2">
                    <Badge variant="secondary" className="bg-card/80 backdrop-blur">
                      {dataset.bands} bands
                    </Badge>
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="text-xl">{dataset.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{dataset.description}</p>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Resolution:</span>
                      <span className="font-medium">{dataset.resolution}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Size:</span>
                      <span className="font-medium">{dataset.size}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Format:</span>
                      <span className="font-medium">{dataset.format}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Updated:</span>
                      <span className="font-medium">{dataset.updated}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {dataset.missions.map((mission) => (
                      <Badge key={mission} variant="outline" className="text-xs">
                        {mission}
                      </Badge>
                    ))}
                  </div>

                  <Button className="w-full" asChild>
                    <Link to={`/explorer/${dataset.id}`}>
                      Open in Explorer <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Datasets;
