'use client';
import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PreviewFrame from './preview-frame';
import { Laptop, Smartphone, Copy, Check, Code, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useToast } from '@/hooks/use-toast';

interface EditorPreviewProps {
    code: string;
    onCodeChange: (code: string) => void;
}

export default function EditorPreview({ code, onCodeChange }: EditorPreviewProps) {
    const { toast } = useToast();
    const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
    const [isCopied, setIsCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setIsCopied(true);
        toast({ title: "Code copied to clipboard!" });
        setTimeout(() => setIsCopied(false), 2000);
    };

    return (
        <TooltipProvider delayDuration={100}>
            <Tabs defaultValue="preview" className="w-full h-full flex flex-col">
                <div className="flex items-center justify-between p-2 border-b">
                    <TabsList>
                        <TabsTrigger value="preview">
                            <Eye className="mr-2 h-4 w-4" />
                            Preview
                        </TabsTrigger>
                        <TabsTrigger value="code">
                            <Code className="mr-2 h-4 w-4" />
                            Code
                        </TabsTrigger>
                    </TabsList>
                    <div className="flex items-center gap-2">
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button variant={device === 'desktop' ? 'secondary' : 'ghost'} size="icon" onClick={() => setDevice('desktop')}>
                                    <Laptop className="h-5 w-5" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent><p>Desktop View</p></TooltipContent>
                        </Tooltip>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button variant={device === 'mobile' ? 'secondary' : 'ghost'} size="icon" onClick={() => setDevice('mobile')}>
                                    <Smartphone className="h-5 w-5" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent><p>Mobile View</p></TooltipContent>
                        </Tooltip>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" onClick={handleCopy}>
                                    {isCopied ? <Check className="h-5 w-5 text-green-500" /> : <Copy className="h-5 w-5" />}
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent><p>Copy Code</p></TooltipContent>
                        </Tooltip>
                    </div>
                </div>
                <TabsContent value="preview" className="flex-grow mt-0">
                    <PreviewFrame htmlContent={code} device={device} />
                </TabsContent>
                <TabsContent value="code" className="flex-grow mt-0 relative">
                    <Editor
                        height="100%"
                        language="html"
                        theme="vs-dark"
                        value={code}
                        onChange={(value) => onCodeChange(value || '')}
                        options={{
                            minimap: { enabled: false },
                            fontSize: 14,
                            wordWrap: 'on',
                            scrollBeyondLastLine: false,
                        }}
                    />
                </TabsContent>
            </Tabs>
        </TooltipProvider>
    );
}
