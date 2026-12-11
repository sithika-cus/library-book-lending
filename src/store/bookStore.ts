
import { create } from "zustand";
import type { Book } from "../types/Book";
import { getBooks } from "../services/bookService";

interface BookState {
    books: Book[];
    loading: boolean;
    error: string;
    initialized: boolean;

    loadBooks: () => Promise<void>;
}

export const useBookStore = create<BookState>((set, get) => ({
    books: [],
    loading: false,
    error: "",
    initialized: false,

    loadBooks: async () => {
        if (get().initialized || get().loading) {
            return;
        }

        set({ loading: true, error: "" });

        try {
            const books = await getBooks();

            set({
                books,
                loading: false,
                initialized: true
            });
        } catch {
            set({
                error: "Unable to load books. Please try again.",
                loading: false
            });
        }
    }
}));
