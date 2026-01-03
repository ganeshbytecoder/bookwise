import { notFound } from 'next/navigation';
import { books } from '@/lib/books';
import { ChatInterface } from '@/components/chat-interface';

export default function BookPage({ params }: { params: { bookId: string } }) {
  const book = books.find((b) => b.id === params.bookId);

  if (!book) {
    notFound();
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-background p-0 sm:p-4">
       <div className="w-full max-w-lg h-full sm:h-[90vh] sm:max-h-[800px] bg-card sm:rounded-2xl shadow-2xl flex flex-col">
         <ChatInterface book={book} />
       </div>
    </div>
  );
}

export function generateStaticParams() {
  return books.map((book) => ({
    bookId: book.id,
  }));
}
