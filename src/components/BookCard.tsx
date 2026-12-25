
import { Link } from "react-router-dom";
import type { Book } from "../types/Book";
import StatusBadge from "./StatusBadge";

interface BookCardProps {
    book: Book;
}

function BookCard({ book }: BookCardProps) {
    return (
        <article className="book-card">

            <div className="book-cover">
                {book.coverImage ? (
                    <>
                        <img
                            src={book.coverImage}
                            alt={`Cover of ${book.title}`}
                            onError={(event) => {
                                event.currentTarget.style.display = "none";
                                const fallback =
                                    event.currentTarget.nextElementSibling;
                                if (fallback instanceof HTMLElement) {
                                    fallback.style.display = "flex";
                                }
                            }}
                        />
                        <div
                            className="book-cover-placeholder"
                            style={{ display: "none" }}
                        >
                            No cover available
                        </div>
                    </>
                ) : (
                    <div className="book-cover-placeholder">
                        No cover available
                    </div>
                )}
            </div>

            <div className="book-card-top">
                <span className="book-category">
                    {book.category}
                </span>

                <StatusBadge
                    availableCopies={book.availableCopies}
                />
            </div>

            <h3>{book.title}</h3>

            <p className="book-author">
                {book.author}
            </p>

            <p>
                Published: {book.publishedYear}
            </p>

            <div className="book-inventory">
                <span>Available copies</span>

                <strong>
                    {book.availableCopies} / {book.totalCopies}
                </strong>
            </div>

            <div className="inventory-track" aria-hidden="true">
                <div
                    className="inventory-fill"
                    style={{
                        width: `${
                            book.totalCopies > 0
                                ? (book.availableCopies /
                                    book.totalCopies) * 100
                                : 0
                        }%`
                    }}
                />
            </div>

            <Link
                to={`/books/${book.id}`}
                aria-label={`View details of ${book.title}`}
            >
                View Details
            </Link>

        </article>
    );
}

export default BookCard;
