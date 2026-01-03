
'use client';

import { BookCard } from '@/components/book-card';
import { books as allBooks } from '@/lib/books';
import { useFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { useCollection } from '@/firebase/firestore/use-collection';
import { addDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Button } from '@/components/ui/button';
import { Plus, Check } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

function AddToLibraryButton({ bookId, userBookIds }: { bookId: string; userBookIds: string[] }) {
    const { user, firestore } = useFirebase();
    const router = useRouter();

    const isInLibrary = userBookIds.includes(bookId);

    const handleToggleLibrary = () => {
        if (!user) {
            router.push('/login');
            return;
        }

        const userBooksColRef = collection(firestore, 'users', user.uid, 'userBooks');

        if (isInLibrary) {
            const userBook = doc(userBooksColRef, bookId);
            deleteDocumentNonBlocking(userBook);
        } else {
            const userBookRef = doc(userBooksColRef, bookId);
             addDocumentNonBlocking(collection(firestore, 'users', user.uid, 'userBooks'), {
                bookId: bookId,
                userId: user.uid,
                wantToRead: true,
             });
        }
    };

    return (
        <Button onClick={handleToggleLibrary} variant={isInLibrary ? 'secondary' : 'default'} className="w-full">
            {isInLibrary ? <Check className="mr-2 h-4 w-4" /> : <Plus className="mr-2 h-4 w-4" />}
            {isInLibrary ? 'In Library' : 'Add to Library'}
        </Button>
    );
}


export default function ExplorePage() {
  const { user, isUserLoading, firestore } = useFirebase();

  const userBooksQuery =
    user && firestore
      ? collection(firestore, 'users', user.uid, 'userBooks')
      : null;

  const { data: userBooks, isLoading: isUserBooksLoading } = useCollection(userBooksQuery as any);

  const userBookIds = userBooks?.map((ub) => ub.bookId) || [];
  const isLoading = isUserLoading || isUserBooksLoading;


  return (
    <main className="container mx-auto px-4 py-8">
      <header className="mb-8 flex items-center justify-between">
        <div className='text-left'>
            <h1 className="text-4xl font-bold font-headline tracking-tight text-primary">
            Explore Books
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
            Discover new books to add to your library.
            </p>
        </div>
        <Button asChild variant="outline">
            <Link href="/">My Library</Link>
        </Button>
      </header>


      {isLoading && (
         <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {Array.from({ length: 12 }).map((_, i) => (
                 <div key={i} className="space-y-3">
                    <div className="overflow-hidden rounded-lg">
                        <div className="aspect-[2/3] w-full bg-muted animate-pulse" />
                    </div>
                    <div className="space-y-1 text-sm">
                        <div className="h-4 bg-muted animate-pulse rounded w-3/4"></div>
                        <div className="h-3 bg-muted animate-pulse rounded w-1/2"></div>
                    </div>
                    <div className="h-10 bg-muted animate-pulse rounded-md w-full"></div>
                </div>
            ))}
        </div>
      )}


      {!isLoading && (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {allBooks.map((book) => (
            <div key={book.id} className="flex flex-col">
              <BookCard book={book} className="flex-grow"/>
              <div className="mt-3">
                <AddToLibraryButton bookId={book.id} userBookIds={userBookIds} />
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
