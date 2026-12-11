
import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useBookStore } from "../store/bookStore";
import type { Book } from "../types/Book";

import BookForm from "../components/BookForm";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";

function EditBookPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const {
        books,
        loading,
        error,
        initialized,
        loadBooks,
        updateBook
    } = useBookStore();

    const [submitError, setSubmitError] = useState("");

    useEffect(() => {
        loadBooks();
    }, [loadBooks]);

    const book = books.find(
        (book) => book.id === Number(id)
    );

    function handleUpdateBook(updatedBook: Omit<Book, "id">) {
        setSubmitError("");

        try {
            updateBook(Number(id), updatedBook);
            navigate(`/books/${id}`);
        } catch {
            setSubmitError("Unable to update the book.");
        }
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    if (loading || !initialized) {
        return <LoadingSpinner />;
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
        <section className="edit-book-page">
            <h1>Edit Book</h1>

            <p>Update the information for this book.</p>

            {submitError && (
                <ErrorMessage message={submitError} />
            )}

            <BookForm
                key={book.id}
                initialData={book}
                onSubmit={handleUpdateBook}
                submitLabel="Save Changes"
            />

            <Link to={`/books/${book.id}`}>
                Cancel
            </Link>
        </section>
    );
}

export default EditBookPage;
