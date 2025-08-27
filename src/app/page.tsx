
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowUp, Plus, Paperclip, Globe, Database } from 'lucide-react';
import LovableIcon from '@/components/lovable-icon';

export default function Home() {
  return (
    <div className="relative min-h-[calc(100vh-64px)] w-full overflow-hidden">
      <div className="absolute inset-0 bg-[#0c0a24] grainy-gradient"></div>
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-128px)] text-center px-4">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 flex items-center gap-3">
          Build something <LovableIcon /> Lovable
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-12">
          Create apps and websites by chatting with AI
        </p>

        <div className="w-full max-w-3xl bg-[#1d1d2b]/80 backdrop-blur-sm rounded-2xl p-4 shadow-2xl">
          <div className="relative">
            <Input 
              placeholder="Ask Lovable to create a web"
              className="w-full bg-transparent border-0 text-white placeholder:text-gray-400 text-lg !ring-0 !outline-none pl-2 pr-12 h-12"
            />
            <Button size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full w-9 h-9 bg-gray-600 hover:bg-gray-500">
              <ArrowUp className="h-5 w-5" />
            </Button>
          </div>
          <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-700/60">
            <Button variant="ghost" className="text-gray-300 hover:bg-gray-700/50 hover:text-white">
              <Plus className="h-4 w-4 mr-2"/>
            </Button>
            <Button variant="ghost" className="text-gray-300 hover:bg-gray-700/50 hover:text-white">
              <Paperclip className="h-4 w-4 mr-2" />
              Attach
            </Button>
            <Button variant="ghost" className="text-gray-300 hover:bg-gray-700/50 hover:text-white">
              <Globe className="h-4 w-4 mr-2" />
              Public
            </Button>
            <Button variant="ghost" className="text-gray-300 hover:bg-gray-700/50 hover:text-white">
              <Database className="h-4 w-4 mr-2" />
              Supabase
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
