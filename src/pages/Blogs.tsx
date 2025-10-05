import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, ArrowRight, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/hero-space.jpg';
import marsImage from '@/assets/dataset-mars.jpg';
import nebulaImage from '@/assets/dataset-nebula.jpg';

const Blogs = () => {
  const posts = [
    {
      id: '1',
      title: 'Discovering Craters: AI-Powered Analysis on Mars',
      excerpt: 'Learn how machine learning algorithms help identify and classify impact craters in high-resolution Mars imagery from the Curiosity rover mission.',
      author: 'Dr. Sarah Chen',
      date: '2024-03-15',
      readTime: '8 min',
      category: 'Analysis',
      image: marsImage,
      featured: true,
    },
    {
      id: '2',
      title: 'Multi-Spectral Imaging: Beyond Visible Light',
      excerpt: 'Exploring how different wavelengths reveal hidden features in space imagery, from infrared to ultraviolet bands.',
      author: 'James Rodriguez',
      date: '2024-03-12',
      readTime: '6 min',
      category: 'Tutorial',
      image: nebulaImage,
      featured: false,
    },
    {
      id: '3',
      title: 'The Future of Space Image Processing',
      excerpt: 'How trillion-pixel imagery and advanced AI are revolutionizing our understanding of the cosmos.',
      author: 'Dr. Emily Watson',
      date: '2024-03-10',
      readTime: '10 min',
      category: 'Research',
      image: heroImage,
      featured: true,
    },
    {
      id: '4',
      title: 'Getting Started with Natural Language Queries',
      excerpt: 'A comprehensive guide to using AI-powered natural language search in astronomical image analysis.',
      author: 'Michael Park',
      date: '2024-03-08',
      readTime: '5 min',
      category: 'Tutorial',
      image: nebulaImage,
      featured: false,
    },
    {
      id: '5',
      title: 'Hubble Deep Field: 30 Years of Discovery',
      excerpt: 'Revisiting the iconic Hubble Deep Field image and the groundbreaking discoveries it enabled.',
      author: 'Dr. Sarah Chen',
      date: '2024-03-05',
      readTime: '12 min',
      category: 'History',
      image: nebulaImage,
      featured: false,
    },
  ];

  const categories = ['All', 'Analysis', 'Tutorial', 'Research', 'History'];
  const featured = posts.filter(p => p.featured);
  const regular = posts.filter(p => !p.featured);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12">
        <div className="container">
          {/* Header */}
          <div className="space-y-4 mb-12">
            <div className="flex items-center gap-2 text-primary">
              <TrendingUp className="h-5 w-5" />
              <span className="text-sm font-medium">Latest Insights</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tighter">Blog & Insights</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Explore the latest research, tutorials, and discoveries in space imagery analysis
            </p>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === 'All' ? 'default' : 'outline'}
                size="sm"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Featured Posts */}
          {featured.length > 0 && (
            <div className="mb-16">
              <h2 className="text-2xl font-bold mb-6">Featured Posts</h2>
              <div className="grid gap-8 md:grid-cols-2">
                {featured.map((post) => (
                  <Card key={post.id} className="border-border/50 overflow-hidden hover-lift group">
                    <div className="relative overflow-hidden h-64">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-full object-cover smooth-transition group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                      <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                        Featured
                      </Badge>
                    </div>

                    <CardHeader>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{post.category}</Badge>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {post.date}
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {post.readTime}
                        </span>
                      </div>
                      <CardTitle className="text-2xl hover:text-primary smooth-transition">
                        <Link to={`/blog/${post.id}`}>{post.title}</Link>
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground">{post.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium">{post.author}</p>
                        <Button variant="ghost" size="sm" asChild>
                          <Link to={`/blog/${post.id}`}>
                            Read More <ArrowRight className="ml-2 h-3 w-3" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Regular Posts */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Recent Posts</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {regular.map((post) => (
                <Card key={post.id} className="border-border/50 overflow-hidden hover-lift group">
                  <div className="relative overflow-hidden h-48">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover smooth-transition group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  </div>

                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2 text-xs text-muted-foreground">
                      <Badge variant="outline" className="text-xs">{post.category}</Badge>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <CardTitle className="text-lg hover:text-primary smooth-transition line-clamp-2">
                      <Link to={`/blog/${post.id}`}>{post.title}</Link>
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-medium">{post.author}</p>
                      <Button variant="ghost" size="sm" asChild>
                        <Link to={`/blog/${post.id}`}>
                          Read <ArrowRight className="ml-1 h-3 w-3" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blogs;
