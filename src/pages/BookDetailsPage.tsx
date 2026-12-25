
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useBookStore } from "../store/bookStore";
import { useAuthStore } from "../store/authStore";

import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import ConfirmDialog from "../components/ConfirmDialog";
import StatusBadge from "../components/StatusBadge";

function BookDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const token = useAuthStore((state) => state.token);

    const {
        books,
        loading,
        error,
        initialized,
        loadBooks,
        deleteBook,
        borrowBook,
        returnBook
    } = useBookStore();

    const [showDeleteDialog, setShowDeleteDialog] =
        useState(false);

    const [actionError, setActionError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    useEffect(() => {
        loadBooks();
    }, [loadBooks]);

    const book = books.find(
        (book) => book.id === Number(id)
    );
    

    function handleBorrowBook() {
  
        if (!token) {
    navigate("/login");
    return;
}

        setActionError("");
        setSuccessMessage("");

        if (!book || book.availableCopies <= 0) {
            setActionError("No copies available to borrow.");
            return;
        }

        try {
            borrowBook(book.id);
            setSuccessMessage("Book borrowed successfully.");
        } catch {
            setActionError("Unable to borrow the book.");
        }
    }

    function handleReturnBook() {

        if (!token) {
    navigate("/login");
    return;
}
        setActionError("");
        setSuccessMessage("");

        if (!book || book.availableCopies >= book.totalCopies) {
            setActionError("There are no borrowed copies to return.");
            return;
        }

        try {
            returnBook(book.id);
            setSuccessMessage("Book returned successfully.");
        } catch {
            setActionError("Unable to return the book.");
        }
    }

    function handleDeleteBook() {

        if (!token) {
    navigate("/login");
    return;
}
        setActionError("");
        setSuccessMessage("");

        try {
            deleteBook(Number(id));
            setShowDeleteDialog(false);
            navigate("/books");
        } catch {
            setShowDeleteDialog(false);
            setActionError("Unable to delete the book.");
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
    <section className="book-details">
        <div className="book-details-layout">
            <div className="book-details-info">
                <h1>{book.title}</h1>

                <p>Author: {book.author}</p>
                <p>ISBN: {book.isbn}</p>
                <p>Category: {book.category}</p>
                <p>Published Year: {book.publishedYear}</p>
                <p>Description: {book.description}</p>
                <p>Total Copies: {book.totalCopies}</p>
                <p>Available Copies: {book.availableCopies}</p>

                <p>
                    Borrowed Copies: {
                        book.totalCopies - book.availableCopies
                    }
                </p>

                <p>
                    Status:{" "}
                    <StatusBadge
                        availableCopies={book.availableCopies}
                    />
                </p>
            </div>

            <div className="book-details-cover">
                {book.coverImage ? (
                    <img
                        src={book.coverImage}
                        alt={`Cover of ${book.title}`}
                        onError={(e) => {
                            e.currentTarget.style.display = "none";
                        }}
                    />
                ) : (
                    <div className="no-cover">
                        No cover available
                    </div>
                )}
            </div>
        </div>
            
            {actionError && (
                <ErrorMessage message={actionError} />
            )}

            <div
                className="success-message"
                role="status"
            >
                {successMessage}
            </div>

            
{token ? (
    <>
        <div className="lending-actions">
            <button
                type="button"
                onClick={handleBorrowBook}
                disabled={book.availableCopies === 0}
            >
                Borrow Book
            </button>

            <button
                type="button"
                onClick={handleReturnBook}
                disabled={
                    book.availableCopies >= book.totalCopies
                }
            >
                Return Book
            </button>
        </div>

        <div className="book-actions">
            <Link to={`/books/${book.id}/edit`}>
                Edit Book
            </Link>

            <button
                type="button"
                className="danger-button"
                onClick={() => setShowDeleteDialog(true)}
            >
                Delete Book
            </button>
        </div>

        {showDeleteDialog && (
            <ConfirmDialog
                title="Delete Book"
                message={`Are you sure you want to delete "${book.title}"? This action cannot be undone.`}
                onConfirm={handleDeleteBook}
                onCancel={() => setShowDeleteDialog(false)}
            />
        )}
    </>
) : (
    <div className="login-notice">
        <p>
            Please log in to borrow or manage books.
        </p>

        <Link to="/login">Login</Link>
    </div>
)}

<Link to="/books">Back to Books</Link>

        </section>
    );
}

export default BookDetailsPage;
