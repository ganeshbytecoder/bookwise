import type { Book } from '@/lib/books';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Check, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import React from 'react';

interface BookCardProps {
  book: Book;
  className?: string;
  isInLibrary?: boolean;
  onToggleLibrary?: () => void;
  showAction?: boolean;
}

export function BookCard({ book, className, isInLibrary, onToggleLibrary, showAction = false }: BookCardProps) {
  const placeholder = PlaceHolderImages.find(
    (p) => p.id === book.coverImageId
  );

  const handleActionClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleLibrary?.();
  }

  return (
    <Card
      className={cn(
        'h-full flex flex-col overflow-hidden transition-all duration-200 ease-in-out group/card',
        showAction ? '' : 'group hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1',
        className
      )}
    >
      <Link href={`/book/${book.id}`} className="block group/link flex-grow flex flex-col focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg">
        <CardContent className="p-0">
          <div className="aspect-[2/3] relative">
            {placeholder ? (
              <Image
                src={placeholder.imageUrl}
                alt={`Cover of ${book.title}`}
                fill
                className="object-cover"
                data-ai-hint={placeholder.imageHint}
              />
            ) : (
              <div className="w-full h-full bg-secondary"></div>
            )}
          </div>
        </CardContent>
        <div className="p-3 flex-grow flex flex-col">
            <p
                className="font-semibold font-headline leading-tight line-clamp-2 flex-grow"
                title={book.title}
            >
                {book.title}
            </p>
            <p className="text-sm text-muted-foreground line-clamp-1 mt-1" title={book.author}>
                {book.author}
            </p>
        </div>
      </Link>
      {showAction && (
        <CardFooter className="p-3 pt-0">
          <Button onClick={handleActionClick} variant={isInLibrary ? 'secondary' : 'default'} className="w-full">
            {isInLibrary ? <Trash2 className="mr-2 h-4 w-4" /> : <Plus className="mr-2 h-4 w-4" />}
            {isInLibrary ? 'Remove' : 'Add to Library'}
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
