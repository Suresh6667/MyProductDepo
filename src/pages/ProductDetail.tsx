import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, ShoppingCart, Star, Minus, Plus, BarChart3, Share2, ShieldCheck, Truck } from 'lucide-react';
import { useApi } from '@/hooks/useApi';
import { Product } from '@/types/product';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { LoadingState } from '@/components/LoadingState';
import { ErrorState } from '@/components/ErrorState';
import { useCartStore } from '@/store/cartStore';
import { useToast } from '@/hooks/use-toast';

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  
  const { addToCart, toggleFavorite, addToCompare, favorites, compareList, items } = useCartStore();
  const { toast } = useToast();

  const { data: product, loading, error, retry } = useApi<Product>(
    `https://fakestoreapi.com/products/${id}`,
    [id]
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-surface">
        <LoadingState type="detail" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gradient-surface">
        <ErrorState error={error || { message: 'Product not found' }} onRetry={retry} type="notfound" />
      </div>
    );
  }

  const isFavorited = favorites.includes(product.id);
  const isInCompare = compareList.includes(product.id);
  const cartItem = items.find(item => item.id === product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast({
      title: "Added to cart",
      description: `${quantity} x ${product.title} added to your cart.`,
    });
  };

  const handleToggleFavorite = () => {
    toggleFavorite(product.id);
    toast({
      title: isFavorited ? "Removed from favorites" : "Added to favorites",
      description: `${product.title} has been ${isFavorited ? 'removed from' : 'added to'} your favorites.`,
    });
  };

  const handleAddToCompare = () => {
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

  const images = [product.image, product.image, product.image, product.image]; // Mock multiple images

  return (
    <div className="min-h-screen bg-gradient-surface">
      {/* Navigation */}
      <div className="container mx-auto px-4 py-4">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Products</span>
        </Link>
      </div>

      <div className="container mx-auto px-4 pb-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <Card className="aspect-square p-6 bg-white">
              <img
                src={images[selectedImage]}
                alt={product.title}
                className="w-full h-full object-contain"
              />
            </Card>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-2">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-md overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-primary' : 'border-border hover:border-primary/50'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.title} ${index + 1}`}
                    className="w-full h-full object-contain p-2 bg-white"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div className="space-y-6">
            {/* Header */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className="capitalize">
                  {product.category}
                </Badge>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleToggleFavorite}
                    className={isFavorited ? 'text-favorite' : 'text-muted-foreground'}
                  >
                    <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
                {product.title}
              </h1>

              {/* Rating */}
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating.rate)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating.rate} ({product.rating.count} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="text-3xl font-bold text-price">
                {formatPrice(product.price)}
              </div>
            </div>

            <Separator />

            {/* Description */}
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            <Separator />

            {/* Quantity & Actions */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <span className="font-medium text-foreground">Quantity:</span>
                <div className="flex items-center border border-border rounded-md">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="px-4 py-2 min-w-[3rem] text-center">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                {cartItem && (
                  <span className="text-sm text-muted-foreground">
                    ({cartItem.quantity} in cart)
                  </span>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={handleAddToCart}
                  className="flex-1 bg-cart hover:bg-cart/90 text-cart-foreground"
                  size="lg"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart - {formatPrice(product.price * quantity)}
                </Button>
                
                <Button
                  onClick={handleAddToCompare}
                  variant="outline"
                  size="lg"
                  disabled={isInCompare}
                  className={isInCompare ? 'bg-primary text-primary-foreground' : ''}
                >
                  <BarChart3 className="w-5 h-5 mr-2" />
                  {isInCompare ? 'In Compare' : 'Compare'}
                </Button>
              </div>
            </div>

            <Separator />

            {/* Features */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <Truck className="w-5 h-5 text-primary" />
                <span>Free shipping on orders over $50</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span>30-day return guarantee</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Star className="w-5 h-5 text-primary" />
                <span>Verified seller with {product.rating.rate}+ rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}