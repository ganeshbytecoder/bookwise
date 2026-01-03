
import { notFound } from 'next/navigation';
import { Book, books } from '@/lib/books';
import { ChatInterface } from '@/components/chat-interface';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

function ChapterNav({ book, selectedChapterId }: { book: Book, selectedChapterId?: string }) {
  const coverImage = PlaceHolderImages.find(p => p.id === book.coverImageId);
  return (
    <Sidebar>
      <div className="flex flex-col h-full">
      <div className="p-4 flex items-center gap-4 border-b">
        <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" asChild>
           <Link href="/" aria-label="Back to library">
            <ChevronLeft size={20} />
           </Link>
        </Button>
         <Avatar className="w-10 h-10 border-2 border-primary">
            {coverImage && <Image src={coverImage.imageUrl} alt={book.title} width={40} height={40} className="object-cover" />}
            <AvatarFallback>{book.title.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="overflow-hidden">
          <h2 className="text-base font-bold font-headline leading-tight truncate">{book.title}</h2>
          <p className="text-sm text-muted-foreground truncate">{book.author}</p>
        </div>
      </div>
      <SidebarContent className="p-2 pr-0">
        <SidebarGroup>
          <SidebarGroupLabel>Chapters</SidebarGroupLabel>
          <SidebarMenu>
            {book.chapters.map((chapter) => (
              <SidebarMenuItem key={chapter.id}>
                <SidebarMenuButton asChild isActive={chapter.id === selectedChapterId}>
                  <Link href={`/book/${book.id}?chapter=${chapter.id}`}>
                    <span className="truncate">{chapter.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
             {book.chapters.length === 0 && (
                <div className="px-2 py-4 text-center text-sm text-muted-foreground">
                    <p>No chapters have been added for this book yet.</p>
                </div>
             )}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      </div>
    </Sidebar>
  );
}


export default function BookPage({ params, searchParams }: { params: { bookId: string }, searchParams: { chapter?: string } }) {
  const book = books.find((b) => b.id === params.bookId);

  if (!book) {
    notFound();
  }

  const selectedChapter = book.chapters.find(c => c.id === searchParams.chapter);

  return (
    <SidebarProvider>
      <div className="flex h-screen bg-background">
        <ChapterNav book={book} selectedChapterId={selectedChapter?.id} />
        <SidebarInset className="flex-1 flex flex-col min-w-0">
           <ChatInterface book={book} chapter={selectedChapter} />
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

export function generateStaticParams() {
  return books.map((book) => ({
    bookId: book.id,
  }));
}
