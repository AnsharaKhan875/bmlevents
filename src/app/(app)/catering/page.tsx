'use client';

import { useCateringMenu } from '@/lib/hooks';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import Image from 'next/image';
import { Utensils } from 'lucide-react';
import type { CateringItem, CateringCategory } from '@/lib/types';

export default function CateringPage() {
  const [menuItems, loading] = useCateringMenu();

  const categories: CateringCategory[] = ['Breakfast', 'Lunch', 'Dinner', 'Desserts', 'Beverages'];

  const filteredMenu = (category: CateringCategory) => {
    return menuItems.filter((item) => item.category === category);
  };

  return (
    <div className="container mx-auto">
      <div className="mb-12 text-center">
        <Utensils className="h-16 w-16 text-primary mx-auto mb-4" />
        <h1 className="text-5xl font-headline text-primary">Our Culinary Offerings</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          A taste of tradition, a feast for the senses.
        </p>
      </div>

      <Tabs defaultValue="Lunch" className="w-full">
        <TabsList className="grid w-full grid-cols-5 max-w-3xl mx-auto">
            {categories.map(category => (
                 <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
            ))}
        </TabsList>
        {categories.map(category => (
            <TabsContent key={category} value={category}>
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <MenuItemSkeleton key={i} />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
                        {filteredMenu(category).map((item) => (
                            <MenuItemCard key={item.id} item={item} />
                        ))}
                    </div>
                )}
            </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

function MenuItemCard({ item }: { item: CateringItem }) {
  return (
    <Card className="overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-2xl flex flex-col">
        <CardHeader className="p-0">
            <div className="overflow-hidden">
                <Image
                    src={item.image}
                    alt={item.name}
                    width={400}
                    height={300}
                    className="object-cover w-full h-48 transition-transform duration-300 hover:scale-110"
                    data-ai-hint="pakistani food"
                />
            </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
            <CardTitle className="text-xl font-bold text-primary mb-2">{item.name}</CardTitle>
            <p className="text-sm text-muted-foreground">{item.description}</p>
        </CardContent>
    </Card>
  );
}

function MenuItemSkeleton() {
  return (
    <div className="flex flex-col space-y-3">
      <Skeleton className="h-[192px] w-full rounded-t-xl" />
      <div className="space-y-2 p-4">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
    </div>
  );
}
