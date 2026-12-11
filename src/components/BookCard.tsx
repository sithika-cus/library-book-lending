
import type { Book } from "../types/Book";
import { Link } from "react-router-dom";

interface BookCardProps {
    book: Book;
}

function BookCard({ book }: BookCardProps) {
    return (
        <article className="book-card">
            <h3>{book.title}</h3>
            <p>Author: {book.author}</p>
            <p>Category: {book.category}</p>
            <p>Available copies: {book.availableCopies}</p>

            <p>
                {book.availableCopies > 0
                    ? "Available"
                    : "Out of stock"}
            </p>

            <Link to={`/books/${book.id}`}>
                View Details
            </Link>
        </article>
    );
}

export default BookCard;
