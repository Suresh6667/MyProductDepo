import { ArrowRight, Sparkles, TrendingUp, Shield, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import heroBanner from '@/assets/hero-banner.jpg';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden mx-4 mb-16">
      {/* Main Hero Card */}
      <Card className="border-0 shadow-2xl bg-gradient-to-br from-primary/5 via-background to-primary/10">
        <CardContent className="p-0">
          <div className="grid lg:grid-cols-2 gap-8 items-center min-h-[600px]">
            {/* Content Side */}
            <div className="px-8 py-12 lg:px-12 lg:py-16">
              <div className="flex items-center space-x-2 bg-primary/10 backdrop-blur-sm rounded-full px-4 py-2 w-fit mb-6">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-primary text-sm font-medium">Premium Collection 2025</span>
              </div>
              
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl mb-6">
                Modern Shopping
                <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  Made Simple
                </span>
              </h1>
              
              <p className="text-lg leading-8 text-muted-foreground max-w-xl mb-8">
                Discover premium products from trusted brands. Enjoy seamless shopping 
                with fast delivery, secure payments, and exceptional customer service.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button size="lg" className="bg-primary hover:bg-primary-hover text-primary-foreground font-semibold px-8 py-3">
                  Start Shopping
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                
                <Button variant="outline" size="lg" className="font-semibold px-8 py-3">
                  Browse Categories
                </Button>
              </div>

              {/* Feature Pills */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3 bg-card/50 rounded-lg px-4 py-3">
                  <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
                    <Truck className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">Free Shipping</div>
                    <div className="text-xs text-muted-foreground">Orders over $50</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 bg-card/50 rounded-lg px-4 py-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Shield className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">Secure Payment</div>
                    <div className="text-xs text-muted-foreground">256-bit SSL</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 bg-card/50 rounded-lg px-4 py-3">
                  <div className="w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-warning" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">Best Prices</div>
                    <div className="text-xs text-muted-foreground">Price guarantee</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Image Side */}
            <div className="relative lg:h-full min-h-[400px] bg-gradient-to-br from-primary/20 to-primary/5">
              <div className="absolute inset-0 overflow-hidden rounded-r-xl">
                <img
                  src={heroBanner}
                  alt="Modern shopping experience"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>
              
              {/* Floating Stats */}
              {/* <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-white/90 backdrop-blur-md rounded-xl p-6 shadow-lg">
                  <div className="grid grid-cols-3 gap-6 text-center">
                    <div>
                      <div className="text-2xl font-bold text-foreground">1000+</div>
                      <div className="text-sm text-muted-foreground">Products</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-foreground">50K+</div>
                      <div className="text-sm text-muted-foreground">Customers</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-foreground">4.9★</div>
                      <div className="text-sm text-muted-foreground">Rating</div>
                    </div>
                  </div>
                </div>
              </div> */}
              {/* Floating Stats */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8">
                <div className="bg-white/90 backdrop-blur-md rounded-xl p-4 sm:p-6 shadow-lg">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-center">
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-foreground">1000+</div>
                      <div className="text-sm text-muted-foreground">Products</div>
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-foreground">50K+</div>
                      <div className="text-sm text-muted-foreground">Customers</div>
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-foreground">4.9★</div>
                      <div className="text-sm text-muted-foreground">Rating</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}