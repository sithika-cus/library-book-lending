import { useState } from "react";
import type { FormEvent } from "react";
import type { Book } from "../types/Book";

type BookFormData = Omit<Book, "id">;

interface BookFormProps {
    initialData?: BookFormData;
    onSubmit: (book: BookFormData) => void;
    submitLabel: string;
}

function BookForm({
    initialData,
    onSubmit,
    submitLabel
}: BookFormProps) {

    const [imageError, setImageError] = useState("");
    const [touched, setTouched] = useState<
        Partial<Record<keyof BookFormData, boolean>>
    >({});
    const [formData, setFormData] = useState<BookFormData>(
        initialData ?? {
            title: "",
            author: "",
            isbn: "",
            category: "",
            publishedYear: new Date().getFullYear(),
            description: "",
            totalCopies: 1,
            availableCopies: 1,
            coverImage: ""
        }
    );

    const errors = {
        title: formData.title.trim().length < 2
            ? "Title must contain at least 2 characters."
            : "",

        author: formData.author.trim().length < 2
            ? "Author must contain at least 2 characters."
            : "",

        isbn: !/^(?:\d{13}|\d{9}[\dX])$/.test(
            formData.isbn.replace(/[-\s]/g, "")
        )
            ? "Enter a valid 10 or 13-character ISBN format."
            : "",

        category: !formData.category.trim()
            ? "Category is required."
            : "",

        publishedYear:
            !Number.isInteger(formData.publishedYear) ||
            formData.publishedYear < 1 ||
            formData.publishedYear > new Date().getFullYear()
                ? "Enter a valid publication year."
                : "",

        description: formData.description.trim().length < 10
            ? "Description must contain at least 10 characters."
            : "",

        totalCopies:
            !Number.isInteger(formData.totalCopies) ||
            formData.totalCopies < 1
                ? "Total copies must be a positive whole number."
                : "",

        availableCopies:
            !Number.isInteger(formData.availableCopies) ||
            formData.availableCopies < 0 ||
            formData.availableCopies > formData.totalCopies
                ? "Available copies must be between 0 and total copies."
                : "",

        coverImage: ""
    };

    const isValid = Object.values(errors).every(
        (error) => error === ""
    );

    function updateField<K extends keyof BookFormData>(
        field: K,
        value: BookFormData[K]
    ) {
        setFormData((previous) => ({
            ...previous,
            [field]: value
        }));
    }

    function markTouched(field: keyof BookFormData) {
        setTouched((previous) => ({
            ...previous,
            [field]: true
        }));
    }

    function fieldError(field: keyof BookFormData): string {
        return touched[field] ? errors[field] : "";
    }

    function handleImageUpload(
        event: React.ChangeEvent<HTMLInputElement>
    ) {
        const file = event.target.files?.[0];

        setImageError("");

        if (!file) {
            return;
        }

        if (!file.type.startsWith("image/")) {
            setImageError("Please select a valid image file.");
            event.target.value = "";
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setImageError("Image size must be less than 2 MB.");
            event.target.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            updateField("coverImage", reader.result as string);
            setImageError("");
        };

        reader.onerror = () => {
            setImageError("Unable to read the selected image. Please try again.");
        };

        reader.readAsDataURL(file);
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!isValid) {
            setTouched({
                title: true,
                author: true,
                isbn: true,
                category: true,
                publishedYear: true,
                description: true,
                totalCopies: true,
                availableCopies: true,
                coverImage: true
            });
            return;
        }

        onSubmit({
            ...formData,
            title: formData.title.trim(),
            author: formData.author.trim(),
            isbn: formData.isbn.replace(/[-\s]/g, ""),
            category: formData.category.trim(),
            description: formData.description.trim()
        });
    }

    return (
        <form
            className="book-form"
            onSubmit={handleSubmit}
            noValidate
        >
            <div className="form-group">
                <label htmlFor="title">Book Title</label>
                <input
                    id="title"
                    type="text"
                    value={formData.title}
                    onChange={(e) =>
                        updateField("title", e.target.value)
                    }
                    onBlur={() => markTouched("title")}
                    aria-invalid={!!fieldError("title")}
                    aria-describedby="title-error"
                    required
                />
                <small id="title-error" className="field-error">
                    {fieldError("title")}
                </small>
            </div>

            <div className="form-group">
                <label htmlFor="author">Author</label>
                <input
                    id="author"
                    type="text"
                    value={formData.author}
                    onChange={(e) =>
                        updateField("author", e.target.value)
                    }
                    onBlur={() => markTouched("author")}
                    aria-invalid={!!fieldError("author")}
                    aria-describedby="author-error"
                    required
                />
                <small id="author-error" className="field-error">
                    {fieldError("author")}
                </small>
            </div>

            <div className="form-group">
                <label htmlFor="isbn">ISBN</label>
                <input
                    id="isbn"
                    type="text"
                    value={formData.isbn}
                    onChange={(e) =>
                        updateField("isbn", e.target.value)
                    }
                    onBlur={() => markTouched("isbn")}
                    aria-invalid={!!fieldError("isbn")}
                    aria-describedby="isbn-error"
                    required
                />
                <small id="isbn-error" className="field-error">
                    {fieldError("isbn")}
                </small>
            </div>

            <div className="form-group">
                <label htmlFor="coverImage">
                    Book Cover Image URL
                </label>

                <input
                    id="coverImage"
                    type="url"
                    placeholder="https://example.com/book-cover.jpg"
                    value={formData.coverImage ?? ""}
                    onChange={(e) =>
                        updateField("coverImage", e.target.value)
                    }
                />

                <small>
                    Paste an image URL to display the book cover.
                </small>

                <label htmlFor="coverUpload">
                    Or Upload Cover from Computer
                </label>

                <input
                    id="coverUpload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                />

                {imageError && (
                    <small className="field-error" role="alert">
                        {imageError}
                    </small>
                )}

                {formData.coverImage && (
                    <div className="book-cover-preview">
                        <img
                            src={formData.coverImage}
                            alt="Book cover preview"
                            onError={(e) => {
                                e.currentTarget.style.display = "none";
                            }}
                        />
                    </div>
                )}
            </div>

            <div className="form-group">
                <label htmlFor="category">Category</label>
                <input
                    id="category"
                    type="text"
                    value={formData.category}
                    onChange={(e) =>
                        updateField("category", e.target.value)
                    }
                    onBlur={() => markTouched("category")}
                    aria-invalid={!!fieldError("category")}
                    aria-describedby="category-error"
                    required
                />
                <small id="category-error" className="field-error">
                    {fieldError("category")}
                </small>
            </div>

            <div className="form-group">
                <label htmlFor="publishedYear">
                    Published Year
                </label>
                <input
                    id="publishedYear"
                    type="number"
                    value={formData.publishedYear || ""}
                    onChange={(e) =>
                        updateField(
                            "publishedYear",
                            Number(e.target.value)
                        )
                    }
                    onBlur={() => markTouched("publishedYear")}
                    aria-invalid={!!fieldError("publishedYear")}
                    aria-describedby="year-error"
                    required
                />
                <small id="year-error" className="field-error">
                    {fieldError("publishedYear")}
                </small>
            </div>

            <div className="form-group">
                <label htmlFor="description">
                    Description
                </label>
                <textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) =>
                        updateField("description", e.target.value)
                    }
                    onBlur={() => markTouched("description")}
                    aria-invalid={!!fieldError("description")}
                    aria-describedby="description-error"
                    required
                />
                <small id="description-error" className="field-error">
                    {fieldError("description")}
                </small>
            </div>

            <div className="form-group">
                <label htmlFor="totalCopies">
                    Total Copies
                </label>
                <input
                    id="totalCopies"
                    type="number"
                    min="1"
                    value={formData.totalCopies}
                    onChange={(e) =>
                        updateField(
                            "totalCopies",
                            Number(e.target.value)
                        )
                    }
                    onBlur={() => markTouched("totalCopies")}
                    aria-invalid={!!fieldError("totalCopies")}
                    aria-describedby="total-error"
                    required
                />
                <small id="total-error" className="field-error">
                    {fieldError("totalCopies")}
                </small>
            </div>

            <div className="form-group">
                <label htmlFor="availableCopies">
                    Available Copies
                </label>
                <input
                    id="availableCopies"
                    type="number"
                    min="0"
                    max={formData.totalCopies}
                    value={formData.availableCopies}
                    onChange={(e) =>
                        updateField(
                            "availableCopies",
                            Number(e.target.value)
                        )
                    }
                    onBlur={() => markTouched("availableCopies")}
                    aria-invalid={!!fieldError("availableCopies")}
                    aria-describedby="available-error"
                    required
                />
                <small id="available-error" className="field-error">
                    {fieldError("availableCopies")}
                </small>
            </div>

            <button type="submit">
                {submitLabel}
            </button>
        </form>
    );
}

export default BookForm;