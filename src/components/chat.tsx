'use client';

import { aiPoweredConversation } from '@/ai/flows/ai-powered-conversations';
import { useToast } from '@/hooks/use-toast';
import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Bot, Loader2, Send, ThumbsDown, ThumbsUp, User, Paperclip, X } from 'lucide-react';
import { useEffect, useRef, useState, useTransition } from 'react';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import TopicSuggestions from './topic-suggestions';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

interface ChatProps {
    username: string;
}

export default function Chat({ username }: ChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [fileContent, setFileContent] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [feedback, setFeedback] = useState<Record<string, 'like' | 'dislike' | null>>({});

  useEffect(() => {
    setMessages([
        {
            id: crypto.randomUUID(),
            role: 'assistant',
            content: `Hi ${username}! I'm Co-Bird, your AI assistant. How can I help you today?`
        }
    ]);
  }, [username]);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('div');
      if (viewport) {
        viewport.scrollTo({
          top: viewport.scrollHeight,
          behavior: 'smooth',
        });
      }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onload = (event) => {
        setFileContent(event.target?.result as string);
      };
      reader.readAsText(selectedFile);
    }
  };
  
  const handleRemoveFile = () => {
    setFile(null);
    setFileContent(null);
    if(fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  const handleSendMessage = (messageContent: string) => {
    if (!messageContent.trim() && !file) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: messageContent,
      fileInfo: file ? { name: file.name, size: file.size } : undefined,
    };
    setMessages((prev) => [...prev, userMessage]);

    startTransition(async () => {
      try {
        const { response } = await aiPoweredConversation({ query: messageContent, fileContent: fileContent ?? undefined });
        const assistantMessage: Message = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: response,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Uh oh! Something went wrong.',
          description: 'There was a problem with the AI response.',
        });
        setMessages((prev) =>
          prev.filter((msg) => msg.id !== userMessage.id)
        );
      } finally {
        handleRemoveFile();
      }
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleSendMessage(input);
    setInput('');
  };
  
  const handleFeedback = (messageId: string, newFeedback: 'like' | 'dislike') => {
    setFeedback(prev => ({
      ...prev,
      [messageId]: prev[messageId] === newFeedback ? null : newFeedback
    }));
  };

  return (
    <Card className="w-full max-w-3xl h-full flex flex-col shadow-lg border-primary/20">
      <div className="flex-1 flex flex-col p-0 overflow-hidden">
        <ScrollArea className="flex-1" ref={scrollAreaRef}>
          <div className="p-6 flex flex-col gap-5">
            {messages.length === 1 && !file ? (
                <>
                {messages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        'flex items-start gap-3 animate-in fade-in',
                        message.role === 'user' ? 'justify-end flex-row-reverse' : 'justify-start'
                      )}
                    >
                      <Avatar className="w-8 h-8 border border-primary/20">
                        <AvatarFallback className={cn(message.role === 'user' ? 'bg-accent' : 'bg-primary/80 text-primary-foreground')}>
                          {message.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                        </AvatarFallback>
                      </Avatar>
                      <div className={cn(
                        "max-w-sm md:max-w-md lg:max-w-xl rounded-xl px-4 py-3 shadow-sm",
                        message.role === 'user'
                          ? "bg-primary text-primary-foreground"
                          : "bg-card border"
                      )}>
                        <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
                      </div>
                    </div>
                ))}
                <TopicSuggestions onTopicSelect={handleSendMessage} />
                </>
            ) : (
              messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    'flex items-start gap-3 animate-in fade-in',
                    message.role === 'user' ? 'justify-end flex-row-reverse' : 'justify-start'
                  )}
                >
                  <Avatar className="w-8 h-8 border border-primary/20">
                    <AvatarFallback className={cn(message.role === 'user' ? 'bg-accent' : 'bg-primary/80 text-primary-foreground')}>
                      {message.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                    </AvatarFallback>
                  </Avatar>
                  <div className={cn(
                    "max-w-sm md:max-w-md lg:max-w-xl rounded-xl px-4 py-3 shadow-sm",
                    message.role === 'user'
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border"
                  )}>
                    {message.fileInfo && (
                        <div className="mb-2 p-2 rounded-md bg-primary/10 border border-primary/20">
                            <div className="flex items-center gap-2 text-xs font-medium">
                                <Paperclip className="w-4 h-4" />
                                <span>{message.fileInfo.name}</span>
                            </div>
                        </div>
                    )}
                    <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
                    {message.role === 'assistant' && (
                        <div className="flex items-center gap-1 mt-2 -ml-2">
                            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleFeedback(message.id, 'like')}>
                                <ThumbsUp className={cn("w-4 h-4", feedback[message.id] === 'like' ? 'text-primary fill-current' : 'text-muted-foreground/60')} />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleFeedback(message.id, 'dislike')}>
                                <ThumbsDown className={cn("w-4 h-4", feedback[message.id] === 'dislike' ? 'text-destructive fill-current' : 'text-muted-foreground/60')} />
                            </Button>
                        </div>
                    )}
                  </div>
                </div>
              ))
            )}
            {isPending && (
              <div className="flex items-start gap-3 animate-in fade-in">
                <Avatar className="w-8 h-8 border border-primary/20">
                  <AvatarFallback className="bg-primary/80 text-primary-foreground">
                    <Bot className="w-5 h-5" />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-card border rounded-xl px-4 py-3 flex items-center shadow-sm">
                  <Loader2 className="w-5 h-5 animate-spin text-primary" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        <div className="p-4 border-t bg-card/50">
          {file && (
            <div className="mb-2 flex items-center justify-between bg-muted/50 p-2 rounded-md text-sm">
                <div className="flex items-center gap-2 font-medium truncate">
                    <Paperclip className="w-4 h-4 shrink-0" />
                    <span className="truncate">{file.name}</span>
                </div>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={handleRemoveFile}>
                    <X className="w-4 h-4" />
                </Button>
            </div>
          )}
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button type="button" variant="ghost" size="icon" onClick={() => fileInputRef.current?.click()} disabled={isPending}>
                      <Paperclip className="w-5 h-5" />
                      <span className="sr-only">Attach file</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Attach file</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <Input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              disabled={isPending}
            />
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your file or anything else..."
              className="flex-1"
              disabled={isPending}
            />
            <Button type="submit" size="icon" disabled={isPending || (!input.trim() && !file)}>
              <Send className="w-5 h-5" />
              <span className="sr-only">Send message</span>
            </Button>
          </form>
        </div>
      </div>
    </Card>
  );
}
