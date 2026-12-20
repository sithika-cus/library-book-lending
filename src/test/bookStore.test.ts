
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { useBookStore } from "../store/bookStore";
import type { Book } from "../types/Book";

const sampleBook: Book = {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    isbn: "9780743273565",
    category: "Fiction",
    publishedYear: 1925,
    description: "A classic American novel.",
    totalCopies: 5,
    availableCopies: 3,
};

describe("BookStore", () => {

    beforeEach(() => {
        useBookStore.setState({
            books: [{ ...sampleBook }],
            loading: false,
            error: "",
            initialized: true,
        });
    });

    afterEach(() => {
        useBookStore.setState({
            books: [],
            loading: false,
            error: "",
            initialized: false,
        });

        useBookStore.persist.clearStorage();
    });

    it("adds a new book successfully", () => {
        const newBook: Omit<Book, "id"> = {
            title: "Atomic Habits",
            author: "James Clear",
            isbn: "9780735211292",
            category: "Self-help",
            publishedYear: 2018,
            description: "A book about building better habits.",
            totalCopies: 4,
            availableCopies: 4,
        };

        useBookStore.getState().addBook(newBook);

        const books = useBookStore.getState().books;

        expect(books).toHaveLength(2);

        expect(books[1]).toMatchObject(newBook);
    });

    it("updates an existing book successfully", () => {
        const updatedBook: Omit<Book, "id"> = {
            ...sampleBook,
            title: "The Great Gatsby - Updated",
        };

        useBookStore.getState().updateBook(1, updatedBook);

        const book = useBookStore.getState().books[0];

        expect(book.title).toBe("The Great Gatsby - Updated");
        expect(book.id).toBe(1);
    });

    it("deletes a book successfully", () => {
        useBookStore.getState().deleteBook(1);

        const books = useBookStore.getState().books;

        expect(books).toHaveLength(0);
    });

    it("borrows a book and reduces available copies", () => {
        useBookStore.getState().borrowBook(1);

        const book = useBookStore.getState().books[0];

        expect(book.availableCopies).toBe(2);
        expect(book.totalCopies).toBe(5);
    });

    it("returns a book and increases available copies", () => {
        useBookStore.getState().returnBook(1);

        const book = useBookStore.getState().books[0];

        expect(book.availableCopies).toBe(4);
        expect(book.totalCopies).toBe(5);
    });

});
