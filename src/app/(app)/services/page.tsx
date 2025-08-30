'use client';

import { useServices } from '@/lib/hooks';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ConciergeBell } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import React from 'react';

export default function ServicesPage() {
  const [services, loading] = useServices();

  return (
    <div className="container mx-auto">
      <div className="mb-12 text-center">
        <ConciergeBell className="h-16 w-16 text-primary mx-auto mb-4" />
        <h1 className="text-5xl font-headline text-primary">Our Services</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Everything you need to make your event unforgettable.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {loading
          ? Array.from({ length: 5 }).map((_, i) => <ServiceCardSkeleton key={i} />)
          : services.map((service) => {
              const IconComponent = service.icon as React.ElementType;
              return (
                <Card
                  key={service.id}
                  className="text-center shadow-lg transition-shadow duration-300 hover:shadow-2xl"
                >
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                      <IconComponent className="h-10 w-10 text-primary" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardTitle className="font-headline text-2xl mb-2 text-primary">
                      {service.name}
                    </CardTitle>
                    <p className="text-muted-foreground">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
      </div>
    </div>
  );
}

function ServiceCardSkeleton() {
  return (
    <Card className="text-center shadow-lg">
      <CardHeader>
        <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
          <Skeleton className="h-10 w-10 rounded-full" />
        </div>
      </CardHeader>
      <CardContent>
        <Skeleton className="h-6 w-3/4 mx-auto mb-2" />
        <Skeleton className="h-4 w-full mx-auto" />
         <Skeleton className="h-4 w-5/6 mx-auto mt-1" />
      </CardContent>
    </Card>
  );
}
