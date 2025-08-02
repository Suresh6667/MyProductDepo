import { Link } from 'react-router-dom';
import { Search, ShoppingCart, Heart, BarChart3, Menu, Scale } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/store/cartStore';
import { useState } from 'react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onCategoryFilter: (category: string) => void;
}

export function Header({ searchQuery, onSearchChange, onCategoryFilter }: HeaderProps) {
  const { getTotalItems, favorites, compareList } = useCartStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const categories = [
    'all',
    "men's clothing",
    "women's clothing",
    'jewelery',
    'electronics'
  ];

  return (
    <header className="sticky top-0 z-50 bg-gradient-surface border-b border-border backdrop-blur-sm">
      <div className="container mx-auto px-4">
        {/* Main Header */}
        <div className="flex items-center justify-between h-header">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              MyProductDepo
            </h1>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 bg-background/50 border-border/50 focus:border-primary"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            {/* Compare Button */}
            <Link to="/compare">
              <Button variant="ghost" size="sm" className="relative hidden sm:flex">
                <Scale className="w-5 h-5" />
                {compareList.length > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs bg-primary justify-center">
                    {compareList.length}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Favorites */}
            <Link to="/favorites">
              <Button variant="ghost" size="sm" className="relative hidden sm:flex">
                <Heart className="w-5 h-5" />
                {favorites.length > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs bg-favorite justify-center">
                    {favorites.length}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Cart */}
            <Link to="/cart">
              <Button variant="ghost" size="sm" className="relative">
                <ShoppingCart className="w-5 h-5" />
                {getTotalItems() > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs bg-cart justify-center">
                    {getTotalItems()}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 bg-background/50 border-border/50 focus:border-primary"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="pb-4 overflow-x-auto">
          <div className="flex space-x-2 min-w-max">
            {categories.map((category) => (
              <Button
                key={category}
                variant="outline"
                size="sm"
                onClick={() => onCategoryFilter(category)}
                className="capitalize whitespace-nowrap hover:bg-primary hover:text-primary-foreground transition-smooth"
              >
                {category === 'all' ? 'All Products' : category}
              </Button>
            ))}
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border pt-4 pb-4">
            <div className="flex flex-col space-y-2">
              <Link to="/favorites">
                <Button variant="ghost" className="justify-start w-full">
                  <Heart className="w-4 h-4 mr-2" />
                  Favorites ({favorites.length})
                </Button>
              </Link>
              <Link to="/compare">
                <Button variant="ghost" className="justify-start w-full">
                  <Scale className="w-4 h-4 mr-2" />
                  Compare ({compareList.length})
                </Button>
              </Link>
              <Link to="/cart">
                <Button variant="ghost" className="justify-start w-full">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Cart ({getTotalItems()})
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}