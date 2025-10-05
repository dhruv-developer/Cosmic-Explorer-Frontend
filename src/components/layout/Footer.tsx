import { Link } from 'react-router-dom';
import { Github, Mail, FileText } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-border/40 bg-card/50 backdrop-blur">
      <div className="container py-8 md:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Product</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/explorer/hubble-deep-field" className="text-muted-foreground hover:text-primary smooth-transition">
                  Explorer
                </Link>
              </li>
              <li>
                <Link to="/datasets" className="text-muted-foreground hover:text-primary smooth-transition">
                  Datasets
                </Link>
              </li>
              <li>
                <Link to="/catalogs" className="text-muted-foreground hover:text-primary smooth-transition">
                  Catalogs
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/docs" className="text-muted-foreground hover:text-primary smooth-transition">
                  Documentation
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="text-muted-foreground hover:text-primary smooth-transition">
                  Blogs
                </Link>
              </li>
              <li>
                <a href="/api/docs" className="text-muted-foreground hover:text-primary smooth-transition">
                  API Reference
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/privacy" className="text-muted-foreground hover:text-primary smooth-transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-muted-foreground hover:text-primary smooth-transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/license" className="text-muted-foreground hover:text-primary smooth-transition">
                  License
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Connect</h3>
            <div className="flex space-x-3">
              <a
                href="https://github.com/cosmic-explorer"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary smooth-transition"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="mailto:contact@cosmicexplorer.space"
                className="text-muted-foreground hover:text-primary smooth-transition"
              >
                <Mail className="h-5 w-5" />
              </a>
              <Link
                to="/docs"
                className="text-muted-foreground hover:text-primary smooth-transition"
              >
                <FileText className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Cosmic Explorer. Built for exploration and discovery.</p>
        </div>
      </div>
    </footer>
  );
};
