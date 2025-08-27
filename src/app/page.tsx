import GenerateForm from '@/components/generate-form';
import ComponentForgeAiIcon from '@/components/lovable-icon';

export default function Home() {
  return (
    <div className="relative min-h-[calc(100vh-64px)] w-full overflow-hidden">
      <div className="absolute inset-0 bg-background bg-gradient-to-br from-background via-background/80 to-primary/10"></div>
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-128px)] text-center px-4">
        
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 flex items-center gap-3 animate-fade-in-up [animation-delay:0.2s]">
          Build with <ComponentForgeAiIcon />
        </h1>
        <p className="text-md md:text-lg text-muted-foreground max-w-2xl mb-8 animate-fade-in-up [animation-delay:0.4s]">
          Create stunning UI components for your apps and websites just by describing them. Powered by generative AI.
        </p>

        <div className="w-full max-w-2xl bg-card/50 backdrop-blur-sm rounded-2xl p-6 shadow-xl border animate-fade-in-up [animation-delay:0.6s]">
          <GenerateForm />
        </div>
        
      </div>
    </div>
  );
}
