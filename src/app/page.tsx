'use client';
import GenerateForm from '@/components/generate-form';
import ComponentForgeAiIcon from '@/components/lovable-icon';
import { communityComponents } from '@/lib/mock-data';
import ComponentCard from '@/components/component-card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import FeaturesGrid from '@/components/features-grid';

export default function Home() {
  return (
    <div className="w-full">
      <div className="relative flex flex-col items-center justify-center min-h-[calc(100vh-128px)] text-center px-4 pt-16 grainy-gradient">
        
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground mb-4 flex items-center gap-3 animate-fade-in-up [animation-delay:0.2s]">
          Build with <ComponentForgeAiIcon />
        </h1>
        <p className="text-md md:text-lg text-muted-foreground max-w-2xl mb-8 animate-fade-in-up [animation-delay:0.4s]">
          Create stunning UI components for your apps and websites just by describing them. Powered by generative AI.
        </p>

        <div className="w-full max-w-4xl bg-black/20 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-white/10 animate-fade-in-up [animation-delay:0.6s]">
          <GenerateForm />
        </div>
        
      </div>

      <FeaturesGrid />

      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="sm:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">Fresh from the community</h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              See what others are creating and get inspired.
            </p>
          </div>

          <div className="mt-20 max-w-lg sm:mx-auto md:max-w-none">
            <div className="grid grid-cols-1 gap-y-16 md:grid-cols-2 lg:grid-cols-3 md:gap-x-12 md:gap-y-16">
              {communityComponents.slice(0, 3).map((component) => (
                <ComponentCard key={component.id} component={component} />
              ))}
            </div>
          </div>
          <div className="mt-16 text-center">
              <Button asChild size="lg">
                <Link href="/community">
                  View Full Gallery <ArrowRight className="ml-2" />
                </Link>
              </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
