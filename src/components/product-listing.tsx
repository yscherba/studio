"use client";

import { useState, useMemo, useTransition } from 'react';
import type { Product } from '@/types';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';
import { suggestProductCategories } from '@/ai/flows/suggest-product-categories';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface ProductListingProps {
  products: Product[];
}

export function ProductListing({ products }: ProductListingProps) {
  const [activeCategories, setActiveCategories] = useState<string[]>([]);
  const [aiCategories, setAiCategories] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const allApiCategories = useMemo(() => {
    return [...new Set(products.map((p) => p.category))];
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (activeCategories.length === 0) return products;
    return products.filter((p) => activeCategories.includes(p.category));
  }, [products, activeCategories]);

  const toggleCategory = (category: string) => {
    setActiveCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleSuggestCategories = async () => {
    startTransition(async () => {
      try {
        const productDescription = filteredProducts
          .slice(0, 10) 
          .map((p) => `${p.title} (Category: ${p.category})`)
          .join(', ');

        if (!productDescription) {
          toast({
            variant: 'default',
            title: 'No Products to Analyze',
            description: 'Showing all products. AI will suggest general categories.',
          });
        }

        const result = await suggestProductCategories({ 
          productDescription: productDescription || "general electronics, jewelry, and clothing"
        });
        
        const newSuggestions = result.suggestedCategories.filter(
            (cat) => !allApiCategories.includes(cat) && !aiCategories.includes(cat)
        );

        if (newSuggestions.length > 0) {
          setAiCategories((prev) => [...new Set([...prev, ...newSuggestions])]);
          toast({
            title: 'New Suggestions Added!',
            description: 'AI found some new categories you might like.',
          });
        } else {
             toast({
                title: 'No New Suggestions',
                description: 'Our AI is up to date with the current categories.',
             });
        }
      } catch (error) {
        console.error('AI suggestion failed:', error);
        toast({
          variant: 'destructive',
          title: 'Uh oh! Something went wrong.',
          description: 'There was a problem with the AI suggestion service.',
        });
      }
    });
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Discover Products</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">Categories</h3>
            <div className="flex flex-wrap gap-2 items-center">
              {allApiCategories.map((category) => (
                <Button
                  key={category}
                  variant={activeCategories.includes(category) ? 'default' : 'outline'}
                  onClick={() => toggleCategory(category)}
                  className="capitalize rounded-full"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
             <div className="flex items-center gap-4">
                <h3 className="text-sm font-medium text-muted-foreground">AI Suggestions</h3>
                <Button onClick={handleSuggestCategories} disabled={isPending} size="sm" variant="outline" className="text-accent border-accent hover:bg-accent hover:text-accent-foreground">
                    {isPending ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="mr-2 h-4 w-4" />
                    )}
                    Suggest more
                </Button>
             </div>
            {aiCategories.length > 0 && (
                <div className="flex flex-wrap gap-2 items-center pt-2">
                {aiCategories.map((category) => (
                    <Button
                    key={category}
                    variant={activeCategories.includes(category) ? 'default' : 'outline'}
                    onClick={() => toggleCategory(category)}
                    className="capitalize rounded-full border-dashed"
                    >
                    {category}
                    </Button>
                ))}
                </div>
            )}
          </div>
        </CardContent>
      </Card>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 rounded-lg bg-card border">
            <h3 className="text-lg font-semibold">No Products Found</h3>
            <p className="text-muted-foreground mt-2">Try clearing some filters to see more products.</p>
            <Button onClick={() => setActiveCategories([])} className="mt-4">Clear Filters</Button>
        </div>
      )}
    </div>
  );
}
