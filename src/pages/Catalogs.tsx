import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Download, Eye, Trash2, Plus } from 'lucide-react';

const Catalogs = () => {
  const catalogs = [
    {
      id: '1',
      name: 'Mars Crater Detection Catalog',
      description: 'Automated detection results for impact craters in Gale Crater region',
      dataset: 'Mars Curiosity Panorama',
      entries: 127,
      created: '2024-03-15',
      format: 'CSV',
    },
    {
      id: '2',
      name: 'Hubble Galaxy Classifications',
      description: 'Manual annotations and classifications of distant galaxies',
      dataset: 'Hubble Deep Field',
      entries: 453,
      created: '2024-03-10',
      format: 'JSON',
    },
    {
      id: '3',
      name: 'Earth Cloud Cover Analysis',
      description: 'Cloud detection and classification from satellite imagery',
      dataset: 'Earth Multi-Spectral',
      entries: 89,
      created: '2024-03-18',
      format: 'CSV',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12">
        <div className="container">
          <div className="space-y-6 mb-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-4xl font-bold tracking-tighter mb-2">Catalogs & Annotations</h1>
                <p className="text-xl text-muted-foreground">
                  Saved detection catalogs and annotation collections
                </p>
              </div>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Catalog
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-border/50">
                <CardContent className="p-4">
                  <p className="text-2xl font-bold text-primary">{catalogs.length}</p>
                  <p className="text-sm text-muted-foreground">Total Catalogs</p>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-4">
                  <p className="text-2xl font-bold text-primary">
                    {catalogs.reduce((sum, cat) => sum + cat.entries, 0)}
                  </p>
                  <p className="text-sm text-muted-foreground">Total Entries</p>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-4">
                  <p className="text-2xl font-bold text-primary">2</p>
                  <p className="text-sm text-muted-foreground">Formats</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="space-y-4">
            {catalogs.map((catalog) => (
              <Card key={catalog.id} className="border-border/50 hover-lift">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1 flex-1">
                      <CardTitle className="text-xl flex items-center gap-2">
                        <FileText className="h-5 w-5 text-primary" />
                        {catalog.name}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">{catalog.description}</p>
                    </div>
                    <Badge variant="outline">{catalog.format}</Badge>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Dataset</p>
                      <p className="text-sm font-medium">{catalog.dataset}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Entries</p>
                      <p className="text-sm font-medium">{catalog.entries}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Created</p>
                      <p className="text-sm font-medium">{catalog.created}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Format</p>
                      <p className="text-sm font-medium">{catalog.format}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="mr-2 h-3 w-3" />
                      View
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="mr-2 h-3 w-3" />
                      Export
                    </Button>
                    <Button variant="outline" size="sm" className="ml-auto text-destructive hover:text-destructive">
                      <Trash2 className="mr-2 h-3 w-3" />
                      Delete
                    </Button>
                  </div>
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

export default Catalogs;
