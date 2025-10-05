import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Telescope, 
  Layers, 
  Zap, 
  Globe, 
  Search, 
  FileText,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import heroImage from '@/assets/hero-space.jpg';
import marsImage from '@/assets/dataset-mars.jpg';
import earthImage from '@/assets/dataset-earth.jpg';
import nebulaImage from '@/assets/dataset-nebula.jpg';

const Landing = () => {
  const features = [
    {
      icon: Telescope,
      title: 'Trillion-Pixel Resolution',
      description: 'Explore space imagery in unprecedented detail with multi-resolution tiled viewing',
    },
    {
      icon: Layers,
      title: 'Multi-Band Analysis',
      description: 'Visualize different spectral bands, create false-color composites, and analyze data',
    },
    {
      icon: Search,
      title: 'AI-Powered Search',
      description: 'Natural language queries and similarity search powered by advanced ML models',
    },
    {
      icon: Zap,
      title: 'Real-Time Tools',
      description: 'Measurements, annotations, detections, and analysis tools at your fingertips',
    },
    {
      icon: Globe,
      title: 'Multiple Missions',
      description: 'Access data from Hubble, Mars rovers, Earth observation, and ISS imagery',
    },
    {
      icon: FileText,
      title: 'Export & Share',
      description: 'Save catalogs, export annotations, and share discoveries with permalinks',
    },
  ];

  const datasets = [
    {
      id: 'hubble-deep-field',
      name: 'Hubble Deep Field',
      description: 'Ultra-deep space imagery revealing thousands of distant galaxies',
      image: nebulaImage,
      missions: 'Hubble Space Telescope',
    },
    {
      id: 'mars-surface',
      name: 'Mars Surface',
      description: 'High-resolution terrain data from Mars Curiosity and Perseverance rovers',
      image: marsImage,
      missions: 'Mars 2020, Curiosity',
    },
    {
      id: 'earth-observation',
      name: 'Earth Observation',
      description: 'Multi-spectral Earth imagery for climate and environmental analysis',
      image: earthImage,
      missions: 'Landsat, Sentinel',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="starfield absolute inset-0 opacity-20" />
        <div className="container relative py-24 md:py-32 lg:py-40">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm">
                <Sparkles className="h-4 w-4 text-primary" />
                <span>Professional Space Imagery Platform</span>
              </div>
              
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                Explore the Universe in{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  Trillion Pixels
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-[600px]">
                Professional-grade space imagery viewer with advanced tools for exploration, analysis, 
                and discovery. Access NASA, ESA, and planetary mission datasets.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="cosmic-glow">
                  <Link to="/explorer/hubble-deep-field">
                    Open Explorer <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/datasets">Browse Datasets</Link>
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg blur-3xl" />
              <Card className="relative border-primary/20 overflow-hidden hover-lift">
                <img 
                  src={heroImage} 
                  alt="Deep space imagery" 
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <CardContent className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-sm text-muted-foreground">Preview: Cosmic Nebula Region</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-card/30">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Professional Tools for Space Exploration
            </h2>
            <p className="text-xl text-muted-foreground max-w-[700px] mx-auto">
              Everything you need to analyze and understand trillion-pixel space imagery
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="border-border/50 hover-lift bg-card/50 backdrop-blur">
                <CardContent className="p-6 space-y-4">
                  <div className="inline-flex p-3 rounded-lg bg-primary/10 cosmic-glow">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Datasets */}
      <section className="py-24">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Featured Datasets
            </h2>
            <p className="text-xl text-muted-foreground max-w-[700px] mx-auto">
              Explore curated collections from leading space missions
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {datasets.map((dataset) => (
              <Card key={dataset.id} className="border-border/50 overflow-hidden hover-lift group">
                <div className="relative overflow-hidden">
                  <img 
                    src={dataset.image} 
                    alt={dataset.name}
                    className="w-full h-[250px] object-cover smooth-transition group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                </div>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{dataset.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{dataset.description}</p>
                    <p className="text-xs text-primary">{dataset.missions}</p>
                  </div>
                  <Button variant="outline" className="w-full" asChild>
                    <Link to={`/explorer/${dataset.id}`}>
                      Explore Dataset <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link to="/datasets">View All Datasets <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="container">
          <Card className="border-primary/20 bg-card/50 backdrop-blur cosmic-glow">
            <CardContent className="p-12 text-center space-y-6">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Ready to Explore?
              </h2>
              <p className="text-xl text-muted-foreground max-w-[600px] mx-auto">
                Start your journey through the cosmos with professional-grade tools and trillion-pixel imagery
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link to="/explorer/hubble-deep-field">
                    Launch Explorer <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/docs">Read Documentation</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
