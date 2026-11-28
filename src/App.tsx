
import { useEffect, useState } from "react";
import type { Book } from "./types/Book";
import { getBooks } from "./services/bookService";

function App() {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadBooks() {
            try {
                const data = await getBooks();
                setBooks(data);
            } catch {
                setError("Unable to load books. Please try again.");
            } finally {
                setLoading(false);
            }
        }

        loadBooks();
    }, []);

    if (loading) {
        return <p>Loading books...</p>;
    }

    if (error) {
        return <p role="alert">{error}</p>;
    }

    return (
        <main>
            <h1>Library Book Lending System</h1>
            <h2>Book Catalogue</h2>

            {books.length === 0 ? (
                <p>No books available.</p>
            ) : (
                <ul>
                    {books.map((book) => (
                        <li key={book.id}>
                            <h3>{book.title}</h3>
                            <p>Author: {book.author}</p>
                            <p>Category: {book.category}</p>
                            <p>
                                Available copies: {book.availableCopies}
                            </p>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}

export default App;
