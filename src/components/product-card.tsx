import Image from 'next/image';
import type { Product } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group flex flex-col h-full overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:shadow-xl animate-in fade-in-0 zoom-in-95">
      <CardHeader className="p-0 border-b">
        <div className="aspect-square relative w-full">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-6 group-hover:scale-105 transition-transform duration-300"
            data-ai-hint="product image"
          />
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <CardTitle className="text-base font-medium leading-snug mb-2 h-10 overflow-hidden text-ellipsis">
          {product.title}
        </CardTitle>
        <Badge variant="secondary" className="font-normal capitalize">
          {product.category}
        </Badge>
      </CardContent>
      <CardFooter className="p-4 pt-0 mt-auto">
        <p className="text-xl font-bold text-primary">${product.price.toFixed(2)}</p>
      </CardFooter>
    </Card>
  );
}
