
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { useBookStore } from "../store/bookStore";
import type { Book } from "../types/Book";

function AddBookPage() {
    const navigate = useNavigate();

    const {
        addBook,
        loadBooks,
        loading,
        initialized,
        error
    } = useBookStore();

    const [submitError, setSubmitError] = useState("");

    useEffect(() => {
        loadBooks();
    }, [loadBooks]);

    function handleAddBook(book: Omit<Book, "id">) {
        setSubmitError("");

        try {
            addBook(book);
            navigate("/books");
        } catch {
            setSubmitError("Unable to save the book.");
        }
    }

    if (error) {
        return <ErrorMessage message={error} />;
    }

    if (loading || !initialized) {
        return <LoadingSpinner />;
    }

    return (
        <section className="add-book-page">
            <h1>Add New Book</h1>

            <p>Enter the information for the new book.</p>

            {submitError && (
                <ErrorMessage message={submitError} />
            )}

            <BookForm
                onSubmit={handleAddBook}
                submitLabel="Add Book"
            />

            <Link to="/books">Cancel</Link>
        </section>
    );
}

export default AddBookPage;
