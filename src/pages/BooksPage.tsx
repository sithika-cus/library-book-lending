
import { useEffect, useState } from "react";
import type { Book } from "../types/Book";
import { getBooks } from "../services/bookService";

import BookList from "../components/BookList";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";

function BooksPage() {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function loadBooks() {
            try {
                const data = await getBooks();

                if (active) {
                    setBooks(data);
                }
            } catch {
                if (active) {
                    setError("Unable to load books. Please try again.");
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadBooks();

        return () => {
            active = false;
        };
    }, []);

    return (
        <section>
            <h1>Book Catalogue</h1>

            {loading ? (
                <LoadingSpinner />
            ) : error ? (
                <ErrorMessage message={error} />
            ) : books.length === 0 ? (
                <EmptyState message="No books available." />
            ) : (
                <BookList books={books} />
            )}
        </section>
    );
}

export default BooksPage;
