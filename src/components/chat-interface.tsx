'use client';

import type { Book } from '@/lib/books';
import React, { useEffect, useRef, useState, useTransition } from 'react';
import Link from 'next/link';
import { ChevronLeft, Send, Sparkles } from 'lucide-react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';

import { sendMessageAction } from '@/app/actions';
import { generateInitialMessage } from '@/ai/flows/ai-book-mentor-initial-message';
import { toast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export interface Message {
  role: 'user' | 'ai';
  content: string;
}

export function ChatInterface({ book }: { book: Book }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isAiResponding, setIsAiResponding] = useState(false);
  const [isPending, startTransition] = useTransition();

  const coverImage = PlaceHolderImages.find(p => p.id === book.coverImageId);

  useEffect(() => {
    startTransition(async () => {
      try {
        const { initialMessage } = await generateInitialMessage({
          bookTitle: book.title,
        });
        setMessages([{ role: 'ai', content: initialMessage }]);
      } catch (error) {
        console.error('Failed to get initial message', error);
        setMessages([
          {
            role: 'ai',
            content: `Hello! I've read "${book.title}". What would you like to discuss?`,
          },
        ]);
        toast({
          title: 'Error',
          description: 'Could not connect to the AI mentor. Please try again later.',
          variant: 'destructive',
        });
      }
    });
  }, [book.title]);

  const handleSendMessage = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const userMessage = input.trim();
    if (!userMessage) return;

    const newMessages: Message[] = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);
    setInput('');
    setIsAiResponding(true);

    const history = newMessages.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    try {
      const { aiResponse } = await sendMessageAction({
        bookTitle: book.title,
        userMessage: userMessage,
        messageHistory: history,
      });
      setMessages((prev) => [...prev, { role: 'ai', content: aiResponse }]);
    } catch (error) {
      console.error('Failed to get AI response', error);
      toast({
        title: 'Error',
        description: 'The AI mentor could not respond. Please try again.',
        variant: 'destructive',
      });
       setMessages((prev) => [...prev, { role: 'ai', content: "I'm sorry, I encountered an error and can't respond right now." }]);
    } finally {
      setIsAiResponding(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto w-full">
      <header className="flex items-center gap-4 p-4 border-b">
        <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
           <Link href="/" aria-label="Back to library">
            <ChevronLeft size={20} />
           </Link>
        </Button>
        <Avatar className="w-10 h-10 border-2 border-primary">
            {coverImage && <AvatarImage src={coverImage.imageUrl} alt={book.title} />}
            <AvatarFallback>{book.title.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h2 className="text-lg font-bold font-headline leading-tight">{book.title}</h2>
          <p className="text-sm text-muted-foreground">{book.author}</p>
        </div>
      </header>
      
      <div className="flex-grow flex flex-col min-h-0">
        <MessageList messages={messages} isPending={isPending} isAiResponding={isAiResponding} book={book} />
      </div>

      <footer className="p-4">
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about the book..."
              className="flex-grow h-12 text-base"
              disabled={isAiResponding || isPending}
            />
            <Button type="submit" size="icon" className="h-12 w-12" disabled={!input.trim() || isAiResponding || isPending} aria-label="Send message">
              <Send size={20} />
            </Button>
          </form>
          <p className="text-xs text-center text-muted-foreground mt-2">
            BookWise AI can make mistakes. Consider checking important information.
          </p>
        </div>
      </footer>
    </div>
  );
}

function MessageList({ messages, isPending, isAiResponding, book }: { messages: Message[], isPending: boolean, isAiResponding: boolean, book: Book }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isPending, isAiResponding]);

  const showWelcome = messages.length === 0 && !isPending;

  return (
    <ScrollArea className="flex-grow" viewportRef={scrollRef}>
        <div className="p-4 space-y-6 max-w-2xl mx-auto w-full">
            {showWelcome && (
              <div className="text-center pt-16">
                <h1 className="text-4xl font-bold font-headline tracking-tight text-primary">{book.title}</h1>
                <p className="mt-2 text-lg text-muted-foreground">by {book.author}</p>
              </div>
            )}
            {isPending && (
                <div className="flex gap-3 items-start">
                    <Avatar className="w-8 h-8 border-2 border-primary">
                        <AvatarFallback><Sparkles size={16} /></AvatarFallback>
                    </Avatar>
                    <div className="bg-secondary rounded-lg p-3 max-w-[80%] space-y-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-4 w-32" />
                    </div>
                </div>
            )}
            {messages.map((message, index) => (
            <div
              key={index}
              className={`flex gap-3 items-start ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {message.role === 'ai' && (
                <Avatar className="w-8 h-8 border-2 border-primary">
                    <AvatarFallback><Sparkles size={16} /></AvatarFallback>
                </Avatar>
              )}
              <div
                className={`rounded-lg p-3 max-w-[80%] ${
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary'
                }`}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
              </div>
            </div>
          ))}
          {messages.length === 1 && !isAiResponding && (
             <Accordion type="single" collapsible className="pt-4">
              <AccordionItem value="item-1">
                <AccordionTrigger>Key Takeaways</AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                    {book.keyTakeaways.map((takeaway, i) => (
                      <li key={i}>{takeaway}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          )}
          {isAiResponding && (
             <div className="flex gap-3 items-start">
                <Avatar className="w-8 h-8 border-2 border-primary">
                    <AvatarFallback><Sparkles size={16} /></AvatarFallback>
                </Avatar>
                <div className="bg-secondary rounded-lg p-3 max-w-[80%]">
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse delay-0"></span>
                        <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse delay-150"></span>
                        <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse delay-300"></span>
                    </div>
                </div>
            </div>
          )}
        </div>
    </ScrollArea>
  )
}
