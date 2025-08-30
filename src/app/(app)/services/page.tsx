import { services } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ConciergeBell } from 'lucide-react';

export default function ServicesPage() {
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
        {services.map((service) => (
          <Card key={service.id} className="text-center shadow-lg transition-shadow duration-300 hover:shadow-2xl">
            <CardHeader>
              <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                <service.icon className="h-10 w-10 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="font-headline text-2xl mb-2 text-primary">{service.name}</CardTitle>
              <p className="text-muted-foreground">{service.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
