'use client';
import GenerateForm from '@/components/generate-form';
import ComponentForgeAiIcon from '@/components/lovable-icon';
import ComponentCard from '@/components/component-card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import FeaturesGrid from '@/components/features-grid';
import { useEffect, useState } from 'react';
import type { Component } from '@/lib/mock-data';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const [components, setComponents] = useState<Component[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchComponents = async () => {
      try {
          const componentsCollection = collection(db, 'components');
          const q = query(componentsCollection, orderBy('createdAt', 'desc'), limit(3));
          const querySnapshot = await getDocs(q);
          const componentsData = querySnapshot.docs.map(doc => ({
              id: doc.id,
              ...doc.data(),
              name: doc.data().prompt, 
              creatorName: doc.data().creatorName,
              creatorAvatar: doc.data().creatorAvatar,
              previewUrl: doc.data().previewUrl || `https://picsum.photos/seed/${doc.id}/600/400`,
              likes: doc.data().likes || 0,
              remixes: doc.data().remixes || 0,
              tags: doc.data().tags || [],
              dataAiHint: doc.data().prompt.split(' ').slice(0,2).join(' ') || 'UI component'
          })) as Component[];
          setComponents(componentsData);
      } catch (error) {
          console.error("Error fetching components:", error);
      } finally {
          setIsLoading(false);
      }
  };

  fetchComponents();
  }, []);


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
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="flex flex-col space-y-3">
                        <Skeleton className="h-[225px] w-full rounded-xl" />
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-[250px]" />
                            <Skeleton className="h-4 w-[200px]" />
                        </div>
                    </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-y-16 md:grid-cols-2 lg:grid-cols-3 md:gap-x-12 md:gap-y-16">
                {components.map((component) => (
                  <ComponentCard key={component.id} component={component} />
                ))}
              </div>
            )}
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
