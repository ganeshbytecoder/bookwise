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
import { cn } from '@/lib/utils';

interface BookCardProps {
  book: Book;
  className?: string;
}

export function BookCard({ book, className }: BookCardProps) {
  const placeholder = PlaceHolderImages.find(
    (p) => p.id === book.coverImageId
  );

  return (
    <Link href={`/book/${book.id}`} className="block group focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg">
      <Card
        className={cn(
          'h-full flex flex-col overflow-hidden transition-all duration-200 ease-in-out group-hover:shadow-lg group-hover:shadow-primary/20 group-hover:-translate-y-1',
          className
        )}
      >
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
        <CardHeader className="p-3 flex-grow">
          <p
            className="font-semibold font-headline leading-tight line-clamp-2"
            title={book.title}
          >
            {book.title}
          </p>
        </CardHeader>
        <CardFooter className="p-3 pt-0">
          <p className="text-sm text-muted-foreground line-clamp-1" title={book.author}>
            {book.author}
          </p>
        </CardFooter>
      </Card>
    </Link>
  );
}
