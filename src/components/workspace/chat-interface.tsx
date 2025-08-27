'use client';
import { useState, useRef, useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Send, User, Bot } from 'lucide-react';
import type { Message } from '@/app/c/[id]/page';
import { Textarea } from '../ui/textarea';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { modifyComponent } from '@/ai/flows/modify-component';

interface ChatInterfaceProps {
    messages: Message[];
    onNewMessage: (message: Message, newCode?: string) => void;
    currentCode: string;
    techStack: string;
}

export default function ChatInterface({ messages, onNewMessage, currentCode, techStack }: ChatInterfaceProps) {
    const { toast } = useToast();
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
        }
    }, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { role: 'user', content: input };
        onNewMessage(userMessage);
        setInput('');
        setIsLoading(true);

        try {
            // In a real app, this would be a server action call.
            // const result = await modifyComponentAction({ instruction: input, code: currentCode, techStack });
            const result = await modifyComponent({ instruction: input, code: currentCode, techStack });
            
            const assistantMessage: Message = { role: 'assistant', content: "Here are the changes you requested." };
            onNewMessage(assistantMessage, result.modifiedCode);
        } catch (error) {
            console.error("AI modification failed:", error);
            const errorMessage: Message = { role: 'assistant', content: "Sorry, I couldn't process that request. Please try again." };
            onNewMessage(errorMessage);
            toast({
                title: "AI Error",
                description: "There was an issue communicating with the AI.",
                variant: "destructive"
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-card">
            <div className="p-4 border-b">
                <h2 className="font-headline text-lg font-semibold">Conversation</h2>
                <p className="text-sm text-muted-foreground">Refine your component with AI.</p>
            </div>
            <ScrollArea className="flex-grow p-4" ref={scrollAreaRef}>
                <div className="space-y-6">
                    {messages.map((message, index) => (
                        <div key={index} className={cn("flex items-start gap-3", message.role === 'user' ? 'justify-end' : 'justify-start')}>
                             {message.role === 'assistant' && (
                                <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                                    <Bot className="h-5 w-5 text-primary-foreground" />
                                </div>
                            )}
                            <div className={cn(
                                "max-w-[80%] p-3 rounded-lg text-sm whitespace-pre-wrap",
                                message.role === 'user' ? 'bg-primary text-primary-foreground rounded-br-none' : 'bg-muted rounded-bl-none'
                            )}>
                                {message.content}
                            </div>
                            {message.role === 'user' && (
                                <div className="flex-shrink-0 h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                                    <User className="h-5 w-5 text-muted-foreground" />
                                </div>
                            )}
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex items-start gap-3 justify-start">
                            <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                                <Bot className="h-5 w-5 text-primary-foreground" />
                            </div>
                            <div className="max-w-[80%] p-3 rounded-lg bg-muted rounded-bl-none">
                                <div className="flex items-center gap-2">
                                    <div className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                                    <div className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                                    <div className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse"></div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </ScrollArea>
            <div className="p-4 border-t">
                <form onSubmit={handleSubmit} className="flex items-start gap-2">
                    <Textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="e.g., 'make the button purple'"
                        className="flex-grow resize-none"
                        rows={1}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSubmit(e);
                            }
                        }}
                        disabled={isLoading}
                    />
                    <Button type="submit" size="icon" disabled={isLoading}>
                        <Send className="h-4 w-4" />
                    </Button>
                </form>
            </div>
        </div>
    );
}
