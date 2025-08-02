import { useState } from 'react';
import { useCartStore } from '@/store/cartStore';
import { useApi } from '@/hooks/useApi';
import { Product } from '@/types/product';
import { Header } from '@/components/Header';
import { ProductCard } from '@/components/ProductCard';
import { LoadingState } from '@/components/LoadingState';
import { ErrorState } from '@/components/ErrorState';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Favorites() {
  const [searchQuery, setSearchQuery] = useState('');
  const { favorites } = useCartStore();
  const { data: products, loading, error, retry } = useApi<Product[]>(
    'https://fakestoreapi.com/products'
  );

  const favoriteProducts = products?.filter(product => 
    favorites.includes(product.id)
  ) || [];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-surface">
        <Header 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onCategoryFilter={() => {}}
        />
        <div className="container mx-auto px-4 py-8">
          <LoadingState type="grid" count={8} />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-surface">
        <Header 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onCategoryFilter={() => {}}
        />
        <ErrorState error={error} onRetry={retry} type="network" />
      </div>
    );
  }

  if (favoriteProducts.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-surface">
        <Header 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onCategoryFilter={() => {}}
        />
        
        <div className="container mx-auto px-4 py-16">
          <div className="text-center max-w-md mx-auto">
            <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-foreground mb-2">No favorites yet</h1>
            <p className="text-muted-foreground mb-6">
              Start browsing and heart the products you love
            </p>
            <Link to="/">
              <Button size="lg">
                Browse Products
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-surface">
      <Header 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onCategoryFilter={() => {}}
      />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            My Favorites
          </h1>
          <p className="text-muted-foreground">
            {favoriteProducts.length} favorite product{favoriteProducts.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoriteProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}