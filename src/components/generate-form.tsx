'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function GenerateForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [prompt, setPrompt] = useState('');
  const [techStack, setTechStack] = useState('HTML/CSS');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      toast({
        title: "Prompt is empty",
        description: "Please describe the component you want to build.",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);

    // This is a mock action for demonstration.
    // In a real app, this would call the AI generation server action.
    setTimeout(() => {
        try {
            const newComponentId = `comp-${Date.now()}`;
            const initialCode = `<!-- 
  Component: ${prompt}
  Tech Stack: ${techStack}
-->
<div class="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 p-8 rounded-lg">
  <div class="text-center">
    <h1 class="text-2xl font-bold font-headline mb-2">Hello, World!</h1>
    <p class="text-gray-600 dark:text-gray-300">This is your generated component.</p>
    <p class="text-sm text-gray-500 mt-4">Your prompt was: "${prompt}"</p>
  </div>
</div>
`;
            
            localStorage.setItem(newComponentId, JSON.stringify({
                prompt,
                techStack,
                code: initialCode,
                messages: [{ role: 'user', content: prompt }]
            }));
            router.push(`/c/${newComponentId}`);
        } catch (error) {
            console.error("Failed to generate component:", error);
            toast({
                title: "Generation Failed",
                description: "Something went wrong. Please try again.",
                variant: "destructive",
            });
            setIsLoading(false);
        }
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative">
        <Textarea
          placeholder="e.g., a responsive login form with social media buttons"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="min-h-[120px] text-base bg-background/50 pr-40"
          required
        />
        <Button 
          type="submit" 
          className="absolute bottom-4 right-4 group transition-all duration-300 ease-in-out hover:w-40" 
          disabled={isLoading}
        >
          <Sparkles className="mr-0 h-5 w-5 transition-all duration-300 ease-in-out group-hover:mr-2" />
          <span className="hidden group-hover:inline">
            {isLoading ? 'Generating...' : 'Generate'}
          </span>
        </Button>
      </div>
      <div className="flex flex-col sm:flex-row gap-4">
        <Select value={techStack} onValueChange={setTechStack}>
          <SelectTrigger className="w-full sm:w-[180px] bg-background/50">
            <SelectValue placeholder="Tech Stack" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="HTML/CSS">HTML/CSS</SelectItem>
            <SelectItem value="React/JSX" disabled>React/JSX (Coming Soon)</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </form>
  );
}
