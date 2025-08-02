import { useState } from 'react';
import { useCartStore } from '@/store/cartStore';
import { useApi } from '@/hooks/useApi';
import { Product } from '@/types/product';
import { Header } from '@/components/Header';
import { LoadingState } from '@/components/LoadingState';
import { ErrorState } from '@/components/ErrorState';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Scale, Star, X, ShoppingCart, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

export function Compare() {
  const [searchQuery, setSearchQuery] = useState('');
  const { 
    compareList, 
    removeFromCompare, 
    clearCompare, 
    addToCart, 
    toggleFavorite, 
    favorites 
  } = useCartStore();
  const { toast } = useToast();

  const { data: products, loading, error, retry } = useApi<Product[]>(
    'https://fakestoreapi.com/products'
  );

  const compareProducts = products?.filter(product => 
    compareList.includes(product.id)
  ) || [];

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast({
      title: "Added to cart",
      description: `${product.title} has been added to your cart.`,
    });
  };

  const handleToggleFavorite = (productId: number) => {
    toggleFavorite(productId);
    const isAdding = !favorites.includes(productId);
    toast({
      title: isAdding ? "Added to favorites" : "Removed from favorites",
      description: isAdding ? "Product added to your favorites." : "Product removed from favorites.",
    });
  };

  const handleRemoveFromCompare = (productId: number) => {
    removeFromCompare(productId);
    toast({
      title: "Removed from comparison",
      description: "Product removed from comparison list.",
    });
  };

  if (loading) return <LoadingState type="grid" count={3} />;
  if (error) return <ErrorState error={error} onRetry={retry} type="network" />;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onCategoryFilter={() => {}}
      />

      <div className="container mx-auto px-4 py-8">
        {compareProducts.length === 0 ? (
          <div className="text-center max-w-md mx-auto py-16">
            <Scale className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-2">No products to compare</h2>
            <p className="text-gray-500 mb-6">Add products to your comparison list to see them here.</p>
            <Link to="/">
              <Button size="lg">Browse Products</Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold">Compare Products</h1>
                <p className="text-gray-500">Comparing {compareProducts.length} product{compareProducts.length !== 1 ? 's' : ''}</p>
              </div>
              <Button variant="outline" onClick={clearCompare}>Clear All</Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {compareProducts.map((product) => (
                <Card key={product.id} className="shadow-lg rounded-xl bg-white relative overflow-hidden">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveFromCompare(product.id)}
                    className="absolute top-2 right-2 z-10 h-8 w-8 p-0 bg-white shadow-md rounded-full"
                  >
                    <X className="w-4 h-4 text-red-500" />
                  </Button>
                  <CardContent className="p-5">
                    <div className="w-full h-56 flex items-center justify-center bg-gray-100 rounded-md mb-4">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="h-full object-contain"
                      />
                    </div>

                    <h3 className="text-lg font-semibold line-clamp-2 mb-1">{product.title}</h3>
                    <Badge variant="secondary" className="mb-3">{product.category}</Badge>

                    <div className="text-sm text-gray-600 mb-1">Price: <span className="text-lg font-bold text-black">${product.price.toFixed(2)}</span></div>

                    <div className="flex items-center gap-1 text-sm text-yellow-500 mb-3">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      {product.rating.rate} ({product.rating.count})
                    </div>

                    <p className="text-sm text-gray-600 line-clamp-3 mb-4">{product.description}</p>

                    <div className="flex gap-2">
                      <Button onClick={() => handleAddToCart(product)} className="flex-1" size="sm">
                        <ShoppingCart className="w-4 h-4 mr-2" /> Add to Cart
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleToggleFavorite(product.id)}
                        className={favorites.includes(product.id) ? 'text-red-500 border-red-400' : ''}
                      >
                        <Heart 
                          className={`w-4 h-4 ${favorites.includes(product.id) ? 'fill-current' : ''}`} 
                        />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
