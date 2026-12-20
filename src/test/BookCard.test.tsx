
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import BookCard from "../components/BookCard";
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

describe("BookCard component", () => {

    it("displays book information correctly", () => {
        render(
            <MemoryRouter>
                <BookCard book={sampleBook} />
            </MemoryRouter>
        );

        expect(
            screen.getByRole("heading", {
                name: "The Great Gatsby",
            })
        ).toBeInTheDocument();

        expect(
            screen.getByText("F. Scott Fitzgerald")
        ).toBeInTheDocument();

        expect(
            screen.getByText("Published: 1925")
        ).toBeInTheDocument();

        expect(
            screen.getByText("3 / 5")
        ).toBeInTheDocument();

        expect(
            screen.getByRole("link", {
                name: "View details of The Great Gatsby",
            })
        ).toHaveAttribute("href", "/books/1");
    });

    it("displays available status when copies exist", () => {
        render(
            <MemoryRouter>
                <BookCard book={sampleBook} />
            </MemoryRouter>
        );

        expect(
            screen.getByText("Available", { exact: true })
        ).toBeInTheDocument();
    });

    it("displays out of stock when no copies exist", () => {
        const unavailableBook: Book = {
            ...sampleBook,
            availableCopies: 0,
        };

        render(
            <MemoryRouter>
                <BookCard book={unavailableBook} />
            </MemoryRouter>
        );

        expect(
            screen.getByText("Out of stock")
        ).toBeInTheDocument();
    });

});
