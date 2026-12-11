
import { useEffect } from "react";
import { useBookStore } from "../store/bookStore";
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

import BookList from "../components/BookList";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";

function BooksPage() {
    const token = useAuthStore((state) => state.token);
    const { books, loading, error, initialized, loadBooks } =
        useBookStore();

    useEffect(() => {
        loadBooks();
    }, [loadBooks]);

    return (
        <section>
            <h1>Book Catalogue</h1>
            {token && (
    <Link to="/books/add">
        Add New Book
    </Link>
)}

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
