import { AlertTriangle, RefreshCw, Wifi, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ApiError } from '@/types/product';

interface ErrorStateProps {
  error: ApiError;
  onRetry: () => void;
  type?: 'general' | 'network' | 'notfound';
}

export function ErrorState({ error, onRetry, type = 'general' }: ErrorStateProps) {
  const getErrorIcon = () => {
    switch (type) {
      case 'network':
        return <Wifi className="w-12 h-12 text-destructive" />;
      case 'notfound':
        return <ShoppingCart className="w-12 h-12 text-muted-foreground" />;
      default:
        return <AlertTriangle className="w-12 h-12 text-destructive" />;
    }
  };

  const getErrorTitle = () => {
    switch (type) {
      case 'network':
        return 'Connection Problem';
      case 'notfound':
        return 'Product Not Found';
      default:
        return 'Something Went Wrong';
    }
  };

  const getErrorMessage = () => {
    switch (type) {
      case 'network':
        return 'Please check your internet connection and try again.';
      case 'notfound':
        return 'The product you\'re looking for doesn\'t exist or has been removed.';
      default:
        return error.message || 'We encountered an unexpected error. Please try again.';
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[400px] p-4">
      <Card className="max-w-md w-full p-8 text-center space-y-6">
        <div className="flex justify-center">
          {getErrorIcon()}
        </div>
        
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-foreground">
            {getErrorTitle()}
          </h3>
          <p className="text-muted-foreground">
            {getErrorMessage()}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={onRetry}
            className="flex items-center space-x-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </Button>
          
          {type === 'notfound' && (
            <Button
              variant="outline"
              onClick={() => window.history.back()}
            >
              Go Back
            </Button>
          )}
        </div>

        {error.status && (
          <p className="text-xs text-muted-foreground">
            Error Code: {error.status}
          </p>
        )}
      </Card>
    </div>
  );
}