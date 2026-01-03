import { notFound } from 'next/navigation';
import { books } from '@/lib/books';
import { ChatInterface } from '@/components/chat-interface';

export default function BookPage({ params }: { params: { bookId: string } }) {
  const book = books.find((b) => b.id === params.bookId);

  if (!book) {
    notFound();
  }

  return (
    <div className="flex justify-center items-center h-screen bg-background">
       <div className="w-full h-full bg-card flex flex-col">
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
