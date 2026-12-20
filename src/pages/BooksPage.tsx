
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { useBookStore } from "../store/bookStore";
import { useAuthStore } from "../store/authStore";

import BookList from "../components/BookList";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";

function BooksPage() {

    const token = useAuthStore((state) => state.token);

    const {
        books,
        loading,
        error,
        initialized,
        loadBooks
    } = useBookStore();

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [availability, setAvailability] = useState("all");
    const [sortBy, setSortBy] = useState("default");

    useEffect(() => {
        loadBooks();
    }, [loadBooks]);

    const categories = [
        ...new Set(books.map((book) => book.category))
    ].sort();

    const searchTerm = search.trim().toLowerCase();

    const filteredBooks = books.filter((book) => {

        const matchesSearch =
            book.title.toLowerCase().includes(searchTerm) ||
            book.author.toLowerCase().includes(searchTerm) ||
            book.isbn.toLowerCase().includes(searchTerm);

        const matchesCategory =
            category === "all" ||
            book.category === category;

        const matchesAvailability =
            availability === "all" ||
            (availability === "available" &&
                book.availableCopies > 0) ||
            (availability === "unavailable" &&
                book.availableCopies === 0);

        return (
            matchesSearch &&
            matchesCategory &&
            matchesAvailability
        );
    });

    const sortedBooks = [...filteredBooks].sort((a, b) => {

        switch (sortBy) {
            case "az":
                return a.title.localeCompare(b.title);

            case "za":
                return b.title.localeCompare(a.title);

            case "newest":
                return b.publishedYear - a.publishedYear;

            case "oldest":
                return a.publishedYear - b.publishedYear;

            default:
                return 0;
        }
    });

    function resetFilters() {
        setSearch("");
        setCategory("all");
        setAvailability("all");
        setSortBy("default");
    }

    return (
        <section className="books-page">

            <div className="catalogue-header">
                <h1>Book Catalogue</h1>

                {token && (
                    <Link
                        to="/books/add"
                        className="primary-link"
                    >
                        + Add New Book
                    </Link>
                )}
            </div>

            {error ? (
                <ErrorMessage message={error} />
            ) : loading || !initialized ? (
                <LoadingSpinner />
            ) : (
                <>
                    <div className="catalogue-controls">

                        <SearchBar
                            value={search}
                            onChange={setSearch}
                        />

                        <FilterBar
                            categories={categories}
                            category={category}
                            availability={availability}
                            sortBy={sortBy}
                            onCategoryChange={setCategory}
                            onAvailabilityChange={setAvailability}
                            onSortChange={setSortBy}
                            onReset={resetFilters}
                        />

                    </div>

                    <h2 className="catalogue-results-heading">
    Catalogue Results
</h2>

                    <p
                        className="results-count"
                        role="status"
                    >
                        Showing {sortedBooks.length} of{" "}
                        {books.length} books
                    </p>

                    {books.length === 0 ? (
                        <EmptyState
                            message="No books in the catalogue."
                        />
                    ) : sortedBooks.length === 0 ? (
                        <EmptyState
                            message="No books match your search or filters."
                        />
                    ) : (
                        <BookList books={sortedBooks} />
                    )}
                </>
            )}

        </section>
    );
}

export default BooksPage;
