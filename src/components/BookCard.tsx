
import type { Book } from "../types/Book";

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
        </article>
    );
}

export default BookCard;
