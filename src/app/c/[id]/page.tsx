'use client';
import { useEffect, useState } from 'react';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import ChatInterface from '@/components/workspace/chat-interface';
import EditorPreview from '@/components/workspace/editor-preview';
import { useToast } from '@/hooks/use-toast';

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface ComponentData {
  prompt: string;
  techStack: string;
  code: string;
  messages: Message[];
}

export default function WorkspacePage({ params }: { params: { id: string } }) {
  const { id } = params;
  const { toast } = useToast();
  const [componentData, setComponentData] = useState<ComponentData | null>(null);
  const [code, setCode] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const dataString = localStorage.getItem(id);
      if (dataString) {
        const data = JSON.parse(dataString) as ComponentData;
        setComponentData(data);
        setCode(data.code);
        setMessages(data.messages);
      } else {
         toast({ title: "Workspace not found", variant: "destructive" });
      }
    } catch (error) {
      console.error("Failed to load workspace:", error);
      toast({ title: "Error loading workspace", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  }, [id, toast]);

  const updateStateAndStorage = (updates: Partial<ComponentData>) => {
    const newData = { ...componentData, ...updates } as ComponentData;
    setComponentData(newData);
    localStorage.setItem(id, JSON.stringify(newData));
  };
  
  const handleCodeUpdate = (newCode: string) => {
    setCode(newCode);
    updateStateAndStorage({ code: newCode });
  };
  
  const handleNewMessage = (newMessage: Message, newCode?: string) => {
    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);

    const updates: Partial<ComponentData> = { messages: updatedMessages };
    if (newCode) {
      setCode(newCode);
      updates.code = newCode;
    }

    updateStateAndStorage(updates);
  };

  if (isLoading) {
    return <div className="flex h-[calc(100vh-64px)] items-center justify-center">Loading Workspace...</div>;
  }

  if (!componentData) {
     return <div className="flex h-[calc(100vh-64px)] items-center justify-center text-destructive">Could not load workspace.</div>;
  }

  return (
    <div className="h-[calc(100vh-64px)] border-t">
        <ResizablePanelGroup direction="horizontal" className="w-full h-full">
            <ResizablePanel defaultSize={40} minSize={25} className="flex flex-col">
                <ChatInterface 
                  messages={messages} 
                  onNewMessage={handleNewMessage}
                  currentCode={code}
                  techStack={componentData.techStack}
                />
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={60} minSize={30}>
                <EditorPreview 
                  code={code} 
                  onCodeChange={handleCodeUpdate}
                />
            </ResizablePanel>
        </ResizablePanelGroup>
    </div>
  );
}
