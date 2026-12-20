
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BookForm from "../components/BookForm";
import type { Book } from "../types/Book";

const validBook: Omit<Book, "id"> = {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    isbn: "9780743273565",
    category: "Fiction",
    publishedYear: 1925,
    description: "A classic American novel.",
    totalCopies: 5,
    availableCopies: 3,
};

describe("BookForm component", () => {

    it("prevents submission when required fields are invalid", async () => {
        const user = userEvent.setup();
        const handleSubmit = vi.fn();

        render(
            <BookForm
                onSubmit={handleSubmit}
                submitLabel="Add Book"
            />
        );

        const submitButton = screen.getByRole("button", {
            name: "Add Book",
        });

        expect(submitButton).toBeDisabled();

        await user.click(submitButton);

        expect(handleSubmit).not.toHaveBeenCalled();
    });

    it("submits valid book information correctly", async () => {
        const user = userEvent.setup();
        const handleSubmit = vi.fn();

        render(
            <BookForm
                initialData={validBook}
                onSubmit={handleSubmit}
                submitLabel="Save Changes"
            />
        );

        const submitButton = screen.getByRole("button", {
            name: "Save Changes",
        });

        expect(submitButton).toBeEnabled();

        await user.click(submitButton);

        expect(handleSubmit).toHaveBeenCalledTimes(1);

        expect(handleSubmit).toHaveBeenCalledWith(validBook);
    });

});
