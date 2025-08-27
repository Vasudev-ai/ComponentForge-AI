'use client';
import GenerateForm from '@/components/generate-form';
import ComponentForgeAiIcon from '@/components/lovable-icon';

export default function Home() {
  return (
    <div className="relative min-h-[calc(100vh-64px)] w-full overflow-hidden">
      <div className="absolute inset-0 grainy-gradient" />
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-128px)] text-center px-4 pt-16">
        
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground mb-4 flex items-center gap-3 animate-fade-in-up [animation-delay:0.2s]">
          Build with <ComponentForgeAiIcon />
        </h1>
        <p className="text-md md:text-lg text-muted-foreground max-w-2xl mb-8 animate-fade-in-up [animation-delay:0.4s]">
          Create stunning UI components for your apps and websites just by describing them. Powered by generative AI.
        </p>

        <div className="w-full max-w-3xl bg-black/20 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/10 animate-fade-in-up [animation-delay:0.6s]">
          <GenerateForm />
        </div>
        
      </div>
    </div>
  );
}
