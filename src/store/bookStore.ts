
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Book } from "../types/Book";
import { getBooks } from "../services/bookService";

interface BookState {
    books: Book[];
    loading: boolean;
    error: string;
    initialized: boolean;

    loadBooks: () => Promise<void>;
    addBook: (book: Omit<Book, "id">) => void;
    updateBook: (id: number, book: Omit<Book, "id">) => void;
    deleteBook: (id: number) => void;
    borrowBook: (id: number) => void;
    returnBook: (id: number) => void;
}

export const useBookStore = create<BookState>()(
    persist(
        (set, get) => ({
            books: [],
            loading: false,
            error: "",
            initialized: false,

            
loadBooks: async () => {
    if (get().loading) {
        return;
    }

    set({ loading: true, error: "" });

    try {
        const fetchedBooks = await getBooks();
        const currentState = get();

        let updatedBooks: Book[];

        if (!currentState.initialized || currentState.books.length === 0) {
            updatedBooks = fetchedBooks;
        } else {
            updatedBooks = currentState.books.map((existingBook) => {
                const matchingBook = fetchedBooks.find(
                    (book) => book.isbn === existingBook.isbn
                );

                return {
                    ...existingBook,
                    coverImage:
                        existingBook.coverImage ||
                        matchingBook?.coverImage
                };
            });
        }

        set({
            books: updatedBooks,
            loading: false,
            error: "",
            initialized: true
        });
    } catch {
        set({
            error: "Unable to load books. Please try again.",
            loading: false
        });
    }
},

            addBook: (book) => {
                set((state) => ({
                    books: [
                        ...state.books,
                        {
                            ...book,
                            id: Date.now()
                        }
                    ]
                }));
            },

            updateBook: (id, updatedBook) => {
                set((state) => ({
                    books: state.books.map((book) =>
                        book.id === id
                            ? { ...updatedBook, id }
                            : book
                    )
                }));
            },

            deleteBook: (id) => {
                set((state) => ({
                    books: state.books.filter(
                        (book) => book.id !== id
                    )
                }));
            },

            borrowBook: (id) => {
                set((state) => ({
                    books: state.books.map((book) =>
                        book.id === id &&
                        book.availableCopies > 0
                            ? {
                                ...book,
                                availableCopies:
                                    book.availableCopies - 1
                            }
                            : book
                    )
                }));
            },

            returnBook: (id) => {
                set((state) => ({
                    books: state.books.map((book) =>
                        book.id === id &&
                        book.availableCopies < book.totalCopies
                            ? {
                                ...book,
                                availableCopies:
                                    book.availableCopies + 1
                            }
                            : book
                    )
                }));
            }
        }),
        {
            name: "libraryhub-books",
            partialize: (state) => ({
                books: state.books,
                initialized: state.initialized
            })
        }
    )
);
