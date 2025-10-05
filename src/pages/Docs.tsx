import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, BookOpen, Code, Zap, Database, Settings, FileText } from 'lucide-react';

const Docs = () => {
  const sections = [
    {
      icon: BookOpen,
      title: 'Getting Started',
      description: 'Quick start guide and basic concepts',
      links: [
        'Introduction to Cosmic Explorer',
        'First Steps with the Viewer',
        'Understanding Datasets',
        'Basic Navigation',
      ],
    },
    {
      icon: Zap,
      title: 'Features',
      description: 'Learn about viewer features and tools',
      links: [
        'Multi-Band Visualization',
        'AI-Powered Search',
        'Detection & Analysis',
        'Annotations & Measurements',
      ],
    },
    {
      icon: Code,
      title: 'API Reference',
      description: 'Backend integration documentation',
      links: [
        'Tile Service API',
        'VLM Query Endpoint',
        'Detection API',
        'Embedding Search',
      ],
    },
    {
      icon: Database,
      title: 'Data Formats',
      description: 'Supported formats and specifications',
      links: [
        'TIFF/GeoTIFF Support',
        'Multi-Band Images',
        'Coordinate Systems',
        'Metadata Standards',
      ],
    },
    {
      icon: Settings,
      title: 'Advanced Usage',
      description: 'Power user features and optimization',
      links: [
        'Performance Tuning',
        'Custom Overlays',
        'Batch Processing',
        'Export Options',
      ],
    },
    {
      icon: FileText,
      title: 'Resources',
      description: 'Additional resources and examples',
      links: [
        'Example Workflows',
        'Best Practices',
        'FAQ',
        'Community Forum',
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12">
        <div className="container">
          {/* Header */}
          <div className="space-y-6 mb-12">
            <div>
              <h1 className="text-4xl font-bold tracking-tighter mb-2">Documentation</h1>
              <p className="text-xl text-muted-foreground">
                Everything you need to know about Cosmic Explorer
              </p>
            </div>

            {/* Search */}
            <div className="relative max-w-xl">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search documentation..." 
                className="pl-10"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid gap-6 mb-12 md:grid-cols-3">
            <Card className="border-primary/20 bg-primary/5 hover-lift">
              <CardContent className="p-6 space-y-3">
                <BookOpen className="h-8 w-8 text-primary" />
                <h3 className="text-lg font-semibold">Quick Start</h3>
                <p className="text-sm text-muted-foreground">
                  Get up and running in 5 minutes
                </p>
                <Button variant="link" className="p-0 h-auto">
                  Start Tutorial →
                </Button>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-primary/5 hover-lift">
              <CardContent className="p-6 space-y-3">
                <Code className="h-8 w-8 text-primary" />
                <h3 className="text-lg font-semibold">API Docs</h3>
                <p className="text-sm text-muted-foreground">
                  Complete API reference and examples
                </p>
                <Button variant="link" className="p-0 h-auto">
                  View API Docs →
                </Button>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-primary/5 hover-lift">
              <CardContent className="p-6 space-y-3">
                <Zap className="h-8 w-8 text-primary" />
                <h3 className="text-lg font-semibold">Examples</h3>
                <p className="text-sm text-muted-foreground">
                  Real-world usage examples
                </p>
                <Button variant="link" className="p-0 h-auto">
                  Browse Examples →
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Documentation Sections */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sections.map((section) => (
              <Card key={section.title} className="border-border/50 hover-lift">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <section.icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{section.title}</CardTitle>
                  </div>
                  <p className="text-sm text-muted-foreground">{section.description}</p>
                </CardHeader>

                <CardContent>
                  <ul className="space-y-2">
                    {section.links.map((link) => (
                      <li key={link}>
                        <Button
                          variant="link"
                          className="p-0 h-auto text-sm font-normal hover:text-primary"
                        >
                          {link}
                        </Button>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 space-y-6">
            <h2 className="text-2xl font-bold">Technical Specifications</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Image Requirements</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <p className="font-medium mb-1">Supported Formats:</p>
                    <p className="text-muted-foreground">TIFF, GeoTIFF, PNG, JPEG</p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Max Resolution:</p>
                    <p className="text-muted-foreground">Unlimited (tiled pyramids)</p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Recommended Tile Size:</p>
                    <p className="text-muted-foreground">256×256 or 512×512 pixels</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>API Endpoints</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <p className="font-medium mb-1">Tile Service:</p>
                    <p className="text-muted-foreground font-mono text-xs">
                      /api/tiles/{'{datasetId}'}/{'{z}'}/{'{x}'}/{'{y}'}
                    </p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">VLM Query:</p>
                    <p className="text-muted-foreground font-mono text-xs">
                      POST /api/vlm-query
                    </p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Detections:</p>
                    <p className="text-muted-foreground font-mono text-xs">
                      POST /api/detect
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Docs;
