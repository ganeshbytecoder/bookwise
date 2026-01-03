
'use client';

import type { Book, Chapter } from '@/lib/books';
import React, { useEffect, useRef, useState, useTransition } from 'react';
import { Send, Sparkles, BookOpen } from 'lucide-react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';

import { sendMessageAction } from '@/app/actions';
import { generateInitialMessage } from '@/ai/flows/ai-book-mentor-initial-message';
import { getChapterSummary } from '@/ai/flows/get-chapter-summary';
import { toast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SidebarTrigger } from './ui/sidebar';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export interface Message {
  role: 'user' | 'ai';
  content: string;
}

export function ChatInterface({ book, chapter }: { book: Book, chapter?: Chapter }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isAiResponding, setIsAiResponding] = useState(false);
  const [isPending, startTransition] = useTransition();

  const coverImage = PlaceHolderImages.find(p => p.id === book.coverImageId);

  useEffect(() => {
    setMessages([]);
    setIsAiResponding(true); // Set loading state for initial message
    startTransition(async () => {
      try {
        let systemMessage: string;
        if (chapter) {
          // The summary is now displayed in the accordion, so we can make the initial message more direct.
          systemMessage = `I'm ready to discuss Chapter ${chapter.id}: "${chapter.title}". What's on your mind?`;
        } else {
          const { initialMessage } = await generateInitialMessage({
            bookTitle: book.title,
          });
          systemMessage = initialMessage;
        }
        setMessages([{ role: 'ai', content: systemMessage }]);
      } catch (error) {
        console.error('Failed to get initial message or summary', error);
        let errorMessage = `Hello! I've read "${book.title}". What would you like to discuss?`;
        if (chapter) {
            errorMessage = `I'm ready to discuss Chapter ${chapter.id}: "${chapter.title}". What's on your mind?`;
        }
        setMessages([{ role: 'ai', content: errorMessage }]);
        toast({
          title: 'Error',
          description: 'Could not connect to the AI mentor. Please try again later.',
          variant: 'destructive',
        });
      } finally {
        setIsAiResponding(false);
      }
    });
  }, [book.title, chapter]);

  const handleSendMessage = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const userMessage = input.trim();
    if (!userMessage) return;

    const newMessages: Message[] = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);
    setInput('');
    setIsAiResponding(true);

    try {
      const { aiResponse } = await sendMessageAction({
        bookTitle: book.title,
        chapterTitle: chapter?.title,
        userMessage: userMessage,
        messageHistory: newMessages,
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
    <div className="flex flex-col h-full w-full">
       <header className="flex items-center gap-4 p-4 border-b">
        <SidebarTrigger className="md:hidden"/>
        <Avatar className="w-10 h-10 border-2 border-primary">
            {coverImage && <Image src={coverImage.imageUrl} alt={book.title} width={40} height={40} className="object-cover" />}
        </Avatar>
        <div className="overflow-hidden">
          <h2 className="text-lg font-bold font-headline leading-tight truncate">{chapter?.title || book.title}</h2>
          <p className="text-sm text-muted-foreground truncate">{chapter ? `Chapter ${chapter.id}` : book.author}</p>
        </div>
      </header>

      <div className="flex-grow flex flex-col min-h-0">
        <MessageList messages={messages} isPending={isPending || (messages.length === 0 && isAiResponding)} isAiResponding={isAiResponding} book={book} chapter={chapter} />
      </div>

      <footer className="p-4 border-t">
        <div className="w-full">
          <form onSubmit={handleSendMessage} className="relative">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={chapter ? `Ask about Chapter ${chapter.id}...` : "Ask about the book..."}
              className="w-full resize-none pr-16 h-12 text-base"
              rows={1}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage(e as any);
                }
              }}
              disabled={isAiResponding || isPending}
            />
            <Button 
                type="submit" 
                size="icon" 
                className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9" 
                disabled={!input.trim() || isAiResponding || isPending} 
                aria-label="Send message">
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

function MessageList({ messages, isPending, isAiResponding, book, chapter }: { messages: Message[], isPending: boolean, isAiResponding: boolean, book: Book, chapter?: Chapter }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isPending, isAiResponding]);

  const showWelcome = messages.length === 0 && !isPending;

  return (
    <ScrollArea className="flex-grow" viewportRef={scrollRef}>
        <div className="p-4 md:p-6 w-full">
            {showWelcome && (
              <div className="text-center pt-16 flex flex-col items-center">
                <BookOpen size={48} className="text-primary mb-4" />
                <h1 className="text-4xl font-bold font-headline tracking-tight">{chapter?.title || book.title}</h1>
                <p className="mt-2 text-lg text-muted-foreground">{chapter ? `Chapter ${chapter.id}` : `by ${book.author}`}</p>
                <p className="mt-4 max-w-2xl text-muted-foreground">
                    {book.chapters.length > 0 ? `Select a chapter to start reading and discussing.` : `Ask a general question to get started.`}
                </p>
              </div>
            )}
            
            {!showWelcome && (
                 <div className="pb-6 space-y-2">
                    {chapter?.summary && (
                        <Accordion type="single" collapsible>
                        <AccordionItem value="item-1">
                            <AccordionTrigger>Summary</AccordionTrigger>
                            <AccordionContent>
                            <p className="text-muted-foreground whitespace-pre-wrap">{chapter.summary}</p>
                            </AccordionContent>
                        </AccordionItem>
                        </Accordion>
                    )}
                    {!chapter && book.summary && (
                        <Accordion type="single" collapsible>
                        <AccordionItem value="item-1">
                            <AccordionTrigger>Summary</AccordionTrigger>
                            <AccordionContent>
                            <p className="text-muted-foreground whitespace-pre-wrap">{book.summary}</p>
                            </AccordionContent>
                        </AccordionItem>
                        </Accordion>
                    )}
                    {chapter && chapter.keyTakeaways.length > 0 && (
                        <Accordion type="single" collapsible>
                        <AccordionItem value="item-1">
                            <AccordionTrigger>Key Takeaways from this Chapter</AccordionTrigger>
                            <AccordionContent>
                            <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                                {chapter.keyTakeaways.map((takeaway, i) => (
                                <li key={i}>{takeaway}</li>
                                ))}
                            </ul>
                            </AccordionContent>
                        </AccordionItem>
                        </Accordion>
                    )}
                    {!chapter && book.keyTakeaways.length > 0 && (
                        <Accordion type="single" collapsible>
                        <AccordionItem value="item-1">
                            <AccordionTrigger>Key Takeaways from the Book</AccordionTrigger>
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
                </div>
            )}
           
            <div className="space-y-6">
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
                className={cn('flex gap-4 items-start', {
                    'justify-end': message.role === 'user',
                })}
                >
                {message.role === 'ai' && (
                    <Avatar className="w-8 h-8 border-2 border-primary shrink-0">
                        <AvatarFallback><Sparkles size={16} /></AvatarFallback>
                    </Avatar>
                )}
                <div
                    className={cn(
                    'rounded-xl p-3 px-4 max-w-[85%] whitespace-pre-wrap',
                    {
                        'bg-primary text-primary-foreground': message.role === 'user',
                        'bg-secondary': message.role === 'ai',
                    }
                    )}
                >
                    <p>{message.content}</p>
                </div>
                </div>
            ))}

            {isAiResponding && !isPending && messages.length > 0 && (
                <div className="flex gap-4 items-start">
                    <Avatar className="w-8 h-8 border-2 border-primary shrink-0">
                        <AvatarFallback><Sparkles size={16} /></AvatarFallback>
                    </Avatar>
                    <div className="bg-secondary rounded-lg p-3 max-w-[85%]">
                        <div className="flex items-center gap-2">
                            <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse delay-0"></span>
                            <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse delay-150"></span>
                            <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse delay-300"></span>
                        </div>
                    </div>
                </div>
            )}
          </div>
        </div>
    </ScrollArea>
  )
}
