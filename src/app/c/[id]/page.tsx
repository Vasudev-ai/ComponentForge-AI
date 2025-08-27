'use client';
import { useEffect, useState, use } from 'react';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import ChatInterface from '@/components/workspace/chat-interface';
import EditorPreview from '@/components/workspace/editor-preview';
import { useToast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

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
  const { id } = use(params);
  const { toast } = useToast();
  const [componentData, setComponentData] = useState<ComponentData | null>(null);
  const [code, setCode] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const getComponent = async () => {
        try {
            const componentDoc = await getDoc(doc(db, "components", id));
            if (componentDoc.exists()) {
                const data = componentDoc.data() as ComponentData;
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
    };
    getComponent();
  }, [id, toast]);

  const updateFirestore = async (updates: Partial<ComponentData>) => {
    const componentRef = doc(db, "components", id);
    try {
        await updateDoc(componentRef, updates);
    } catch (error) {
        console.error("Failed to save changes:", error);
        toast({ title: "Error saving changes", variant: "destructive" });
    }
  };
  
  const handleCodeUpdate = (newCode: string) => {
    setCode(newCode);
    updateFirestore({ code: newCode });
  };
  
  const handleNewMessage = (newMessage: Message, newCode?: string) => {
    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);

    const updates: Partial<ComponentData> = { messages: updatedMessages };
    if (newCode) {
      setCode(newCode);
      updates.code = newCode;
    }
    updateFirestore(updates);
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
