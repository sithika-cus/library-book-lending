
import { useEffect } from "react";
import { useBookStore } from "../store/bookStore";

import BookList from "../components/BookList";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";

function BooksPage() {
    const { books, loading, error, initialized, loadBooks } =
        useBookStore();

    useEffect(() => {
        loadBooks();
    }, [loadBooks]);

    return (
        <section>
            <h1>Book Catalogue</h1>

            {error ? (
                <ErrorMessage message={error} />
            ) : loading || !initialized ? (
                <LoadingSpinner />
            ) : books.length === 0 ? (
                <EmptyState message="No books available." />
            ) : (
                <BookList books={books} />
            )}
        </section>
    );
}

export default BooksPage;
