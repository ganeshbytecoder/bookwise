import { BookCard } from '@/components/book-card';
import { books } from '@/lib/books';

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold font-headline tracking-tight text-primary">
          BookWise AI
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Your Personal Library, Reimagined.
        </p>
      </header>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </main>
  );
}
