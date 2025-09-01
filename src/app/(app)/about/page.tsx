import { Logo } from '@/components/logo';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="container mx-auto">
      <div className="bg-card p-8 md:p-12 rounded-lg shadow-xl">
        <div className="text-center mb-12">
            <Logo className="h-20 w-auto mx-auto text-primary mb-4" />
            <h1 className="text-5xl font-headline text-primary">About BML Events</h1>
            <p className="mt-2 text-xl text-muted-foreground">Crafting Memories Since 2020</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-lg">
                <p>
                    At BML Events, we believe every event is a story waiting to be told. Founded on the principles of elegance, excellence, and exceptional service, we specialize in providing the perfect canvas for your most cherished moments. Whether it's a grand wedding, a corporate gala, or an intimate gathering, our portfolio of exquisite Banquets, luxurious Marquees, and serene Lawns offers something for every occasion.
                </p>
                <p>
                    Our journey began with a simple vision: to create a seamless and inspiring event planning experience. We combine stunning venues with a comprehensive suite of services, including bespoke decoration, world-class catering, and state-of-the-art technical support. Our dedicated team works tirelessly to ensure that every detail is perfect, allowing you to relax and enjoy your celebration.
                </p>
                 <p>
                    We are more than just a venue provider; we are your partners in celebration. Welcome to the BML family.
                </p>
            </div>
            <div>
                <Image 
                    src="https://picsum.photos/seed/team/800/600"
                    alt="Team Photo"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-md object-cover"
                    data-ai-hint="team photo"
                />
            </div>
        </div>
      </div>
    </div>
  );
}
