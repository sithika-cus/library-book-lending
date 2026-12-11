
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import type { Book } from "../types/Book";
import { getBooks } from "../services/bookService";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";

function BookDetailsPage() {
    const { id } = useParams();

    const [book, setBook] = useState<Book | undefined>();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function loadBook() {
            setLoading(true);
            setError("");

            try {
                const books = await getBooks();

                const selectedBook = books.find(
                    (book) => book.id === Number(id)
                );

                if (active) {
                    setBook(selectedBook);
                }
            } catch {
                if (active) {
                    setError("Unable to load book details.");
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadBook();

        return () => {
            active = false;
        };
    }, [id]);

    if (loading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    if (!book) {
        return (
            <section>
                <EmptyState message="Book not found." />
                <Link to="/books">Back to Books</Link>
            </section>
        );
    }

    return (
        <section className="book-details">
            <h1>{book.title}</h1>

            <p>Author: {book.author}</p>
            <p>ISBN: {book.isbn}</p>
            <p>Category: {book.category}</p>
            <p>Published Year: {book.publishedYear}</p>
            <p>Description: {book.description}</p>
            <p>Total Copies: {book.totalCopies}</p>
            <p>Available Copies: {book.availableCopies}</p>

            <p>
                Status: {book.availableCopies > 0
                    ? "Available"
                    : "Out of stock"}
            </p>

            <Link to="/books">Back to Books</Link>
        </section>
    );
}

export default BookDetailsPage;
