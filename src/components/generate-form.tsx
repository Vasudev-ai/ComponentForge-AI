'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { generateComponent } from '@/ai/flows/generate-component';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function GenerateForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { user } = useAuth();
  const [prompt, setPrompt] = useState('');
  const [techStack, setTechStack] = useState('HTML/CSS');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
        toast({
            title: "Not logged in",
            description: "Please log in to generate components.",
            variant: "destructive",
        });
        return router.push('/login');
    }
    if (!prompt.trim()) {
      toast({
        title: "Prompt is empty",
        description: "Please describe the component you want to build.",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);

    try {
        const result = await generateComponent({ prompt, techStack });
        
        const newComponent = {
            prompt,
            techStack,
            code: result.code,
            messages: [{ role: 'user', content: prompt }],
            creatorId: user.uid,
            creatorName: user.displayName || 'Anonymous',
            creatorAvatar: user.photoURL || '',
            createdAt: new Date().toISOString(),
            likes: 0,
            remixes: 0,
        };

        const docRef = await addDoc(collection(db, "components"), newComponent);
        router.push(`/c/${docRef.id}`);

    } catch (error) {
        console.error("Failed to generate component:", error);
        toast({
            title: "Generation Failed",
            description: "Something went wrong. Please try again.",
            variant: "destructive",
        });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative">
        <Textarea
          placeholder="e.g., a responsive login form with social media buttons"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="min-h-[140px] text-base bg-black/30 pr-28 border-white/20 focus-visible:ring-primary/50"
          required
        />
        <Button 
          type="submit" 
          className="absolute bottom-3 right-3" 
          disabled={isLoading}
          size="sm"
        >
          <Sparkles className="mr-2 h-4 w-4" />
          <span>
            {isLoading ? 'Generating...' : 'Generate'}
          </span>
        </Button>
      </div>
      <div className="flex flex-col sm:flex-row gap-4">
        <Select value={techStack} onValueChange={setTechStack}>
          <SelectTrigger className="w-full sm:w-[180px] bg-black/30 border-white/20">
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
