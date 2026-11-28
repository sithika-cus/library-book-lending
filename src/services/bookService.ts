
import type { Book } from "../types/Book";

const BOOKS_URL = `${import.meta.env.BASE_URL}data/books.json`;

export async function getBooks(): Promise<Book[]> {
    const response = await fetch(BOOKS_URL);

    if (!response.ok) {
        throw new Error("Failed to load books.");
    }

    const books: Book[] = await response.json();

    return books;
}
