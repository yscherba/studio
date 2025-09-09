import { SiteHeader } from '@/components/site-header';
import { ProductListing } from '@/components/product-listing';
import type { Product } from '@/types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';

async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch('https://fakestoreapi.com/products', { cache: 'no-store' });
    if (!res.ok) {
      throw new Error('Failed to fetch products');
    }
    return res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="relative flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          {products.length === 0 ? (
             <Alert variant="destructive" className="mt-8">
               <AlertTriangle className="h-4 w-4" />
               <AlertTitle>Error Loading Products</AlertTitle>
               <AlertDescription>
                 We couldn&apos;t load products from the store. Please check your internet connection or try again later.
               </AlertDescription>
             </Alert>
          ) : (
            <ProductListing products={products} />
          )}
        </div>
      </main>
    </div>
  );
}
