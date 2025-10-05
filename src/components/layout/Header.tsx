import { Link } from 'react-router-dom';
import { Telescope, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';

export const Header = () => {
  const navigation = [
    { name: 'Explorer', href: '/explorer/hubble-deep-field' },
    { name: 'Datasets', href: '/datasets' },
    { name: 'Catalogs', href: '/catalogs' },
    { name: 'Blogs', href: '/blogs' },
    { name: 'Docs', href: '/docs' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link to="/" className="flex items-center space-x-2 mr-8">
          <Telescope className="h-6 w-6 text-primary" />
          <span className="font-semibold text-xl">Cosmic Explorer</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium flex-1">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className="smooth-transition hover:text-primary"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" asChild className="hidden md:inline-flex">
            <Link to="/account">Account</Link>
          </Button>
          
          {/* Mobile Navigation */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <nav className="flex flex-col space-y-4 mt-8">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="text-lg smooth-transition hover:text-primary"
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  to="/account"
                  className="text-lg smooth-transition hover:text-primary"
                >
                  Account
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
