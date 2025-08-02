import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, BarChart3, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/store/cartStore';
import { Product } from '@/types/product';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [imageLoading, setImageLoading] = useState(true);
  const { addToCart, toggleFavorite, addToCompare, favorites, compareList } = useCartStore();
  const { toast } = useToast();
  
  const isFavorited = favorites.includes(product.id);
  const isInCompare = compareList.includes(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast({
      title: "Added to cart",
      description: `${product.title} has been added to your cart.`,
    });
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product.id);
    toast({
      title: isFavorited ? "Removed from favorites" : "Added to favorites",
      description: `${product.title} has been ${isFavorited ? 'removed from' : 'added to'} your favorites.`,
    });
  };

  const handleAddToCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (compareList.length >= 3) {
      toast({
        title: "Compare list full",
        description: "You can only compare up to 3 products at once.",
        variant: "destructive",
      });
      return;
    }
    
    addToCompare(product.id);
    toast({
      title: "Added to compare",
      description: `${product.title} has been added to your compare list.`,
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden bg-gradient-surface rounded-xl">
  <Link to={`/product/${product.id}`} className="block">
    {/* Image Container */}
    <div className="relative aspect-square overflow-hidden bg-surface">
      {imageLoading && (
        <div className="absolute inset-0 bg-gradient-to-r from-muted via-background to-muted animate-pulse" />
      )}
      <img
        src={product.image}
        alt={product.title}
        className={`w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-105 ${
          imageLoading ? 'opacity-0' : 'opacity-100'
        }`}
        onLoad={() => setImageLoading(false)}
        onError={() => setImageLoading(false)}
      />

      {/* Overlay Actions */}
      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <Button
          size="sm"
          className="bg-white/90 text-foreground hover:bg-white backdrop-blur-sm"
        >
          <Eye className="w-4 h-4 mr-2" />
          Quick View
        </Button>
      </div>

      {/* Category Badge */}
      <Badge className="absolute top-2 left-2 bg-white/90 text-foreground hover:bg-white text-xs sm:text-sm">
        {product.category}
      </Badge>

      {/* Favorite Button */}
      <Button
        size="icon"
        variant="ghost"
        className={`absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 hover:bg-white backdrop-blur-sm ${
          isFavorited ? 'text-favorite' : 'text-muted-foreground'
        }`}
        onClick={handleToggleFavorite}
      >
        <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
      </Button>
    </div>

    {/* Content */}
    <div className="px-3 py-4 sm:p-4 space-y-3">
      {/* Title */}
      <h3 className="font-medium text-sm sm:text-base line-clamp-2 group-hover:text-primary transition-colors">
        {product.title}
      </h3>

      {/* Rating */}
      <div className="flex items-center space-x-1">
        <div className="flex items-center">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm text-muted-foreground ml-1">
            {product.rating.rate.toFixed(1)} ({product.rating.count})
          </span>
        </div>
      </div>

      {/* Price */}
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-price">
          {formatPrice(product.price)}
        </span>
      </div>
    </div>
  </Link>

  {/* Action Buttons */}
  <div className="px-3 pb-4 sm:p-4 pt-0 flex flex-wrap gap-2">
    <Button
      onClick={handleAddToCart}
      className="flex-1 bg-cart hover:bg-cart/90 text-cart-foreground"
      size="sm"
    >
      <ShoppingCart className="w-4 h-4 mr-2" />
      Add to Cart
    </Button>

    <Button
      onClick={handleAddToCompare}
      variant="outline"
      size="sm"
      className={`w-10 h-10 p-0 flex items-center justify-center ${
        isInCompare ? 'bg-primary text-primary-foreground' : ''
      }`}
      disabled={isInCompare}
    >
      <BarChart3 className="w-4 h-4" />
    </Button>
  </div>
</Card>

  );
}