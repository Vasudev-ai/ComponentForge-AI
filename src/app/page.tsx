import GenerateForm from '@/components/generate-form';
import ComponentCard from '@/components/component-card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { communityComponents } from '@/lib/mock-data';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <section className="text-center flex flex-col items-center mb-20 md:mb-28">
        <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4 tracking-tighter bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
          Craft UI Components with AI
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8">
          Describe your desired component in plain English, and let our AI bring it to life. Go from idea to interactive code in seconds.
        </p>
        <div className="w-full max-w-3xl">
          <GenerateForm />
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold font-headline">From the Community</h2>
          <Button variant="ghost" asChild>
            <Link href="/community">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {communityComponents.slice(0, 3).map((component) => (
            <ComponentCard key={component.id} component={component} />
          ))}
        </div>
      </section>
    </div>
  );
}
