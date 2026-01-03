
'use client';
import { BookCard } from '@/components/book-card';
import { useFirebase, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { useCollection } from '@/firebase/firestore/use-collection';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { books as allBooks } from '@/lib/books';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useRouter } from 'next/navigation';

export default function Home() {
  const { user, isUserLoading, firestore } = useFirebase();
  const router = useRouter();

  const userBooksQuery = useMemoFirebase(
    () =>
      user && firestore
        ? collection(firestore, 'users', user.uid, 'userBooks')
        : null,
    [user, firestore]
  );

  const { data: userBooks, isLoading: isUserBooksLoading } =
    useCollection(userBooksQuery);

  const userBookIds = userBooks?.map((ub) => ub.bookId) || [];
  const libraryBooks = allBooks.filter((book) => userBookIds.includes(book.id));
  const isLoading = isUserLoading || isUserBooksLoading;

  const handleRemoveFromLibrary = (bookId: string) => {
    if (!user || !firestore) {
      router.push('/login');
      return;
    }
    const userBookDocRef = doc(firestore, 'users', user.uid, 'userBooks', bookId);
    deleteDocumentNonBlocking(userBookDocRef);
  };


  return (
    <main className="container mx-auto px-4 py-8">
       <header className="mb-8 flex items-center justify-between">
        <div className="text-left">
            <h1 className="text-4xl font-bold font-headline tracking-tight text-primary">
            My Library
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
            Your personal collection of books.
            </p>
        </div>
         <Button asChild>
            <Link href="/explore">Explore Books</Link>
        </Button>
      </header>

      {isLoading && (
         <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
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

      {!isLoading && !user && (
        <div className="text-center py-16">
            <h2 className="text-2xl font-bold">Welcome to BookWise AI</h2>
            <p className="text-muted-foreground mt-2 mb-6">Please sign in to manage your personal library.</p>
            <Button asChild>
                <Link href="/login">Sign In</Link>
            </Button>
        </div>
      )}

      {!isLoading && user && libraryBooks.length === 0 && (
         <div className="text-center py-16 border-2 border-dashed border-muted-foreground/30 rounded-lg">
            <h2 className="text-2xl font-bold">Your Library is Empty</h2>
            <p className="text-muted-foreground mt-2 mb-6">Add books from the explore page to get started.</p>
            <Button asChild>
                <Link href="/explore">Explore Books</Link>
            </Button>
        </div>
      )}

      {!isLoading && user && libraryBooks.length > 0 && (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {libraryBooks.map((book) => (
               <div key={book.id} className="flex flex-col">
                    <BookCard
                        book={book}
                        isInLibrary={true}
                        onToggleLibrary={() => handleRemoveFromLibrary(book.id)}
                        className="flex-grow"
                        showAction={false}
                    />
                </div>
            ))}
        </div>
      )}
    </main>
  );
}
