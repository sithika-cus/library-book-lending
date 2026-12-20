
import { useEffect } from "react";
import { Link } from "react-router-dom";

import { useBookStore } from "../store/bookStore";

import StatCard from "../components/StatCard";
import BookList from "../components/BookList";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";

function HomePage() {

    const {
        books,
        loading,
        error,
        initialized,
        loadBooks
    } = useBookStore();

    useEffect(() => {
        loadBooks();
    }, [loadBooks]);

    const totalTitles = books.length;

    const totalCopies = books.reduce(
        (sum, book) => sum + book.totalCopies,
        0
    );

    const availableCopies = books.reduce(
        (sum, book) => sum + book.availableCopies,
        0
    );

    const borrowedCopies =
        totalCopies - availableCopies;

    const featuredBooks = books
        .filter((book) => book.availableCopies > 0)
        .slice(0, 3);

    return (
        <section className="home-page">

            <section className="hero-section">

                <span className="hero-label">
                    YOUR DIGITAL LIBRARY
                </span>

                <h1>Welcome to LibraryHub</h1>

                <p>
                    Discover, explore and borrow books
                    from our growing library collection.
                </p>

                <Link
                    to="/books"
                    className="hero-button"
                >
                    Browse Books →
                </Link>

            </section>

            {error ? (
                <ErrorMessage message={error} />
            ) : loading || !initialized ? (
                <LoadingSpinner />
            ) : (
                <>
                    <section className="overview-section">

                        <h2>Library Overview</h2>

                        <div className="stats-grid">

                            <StatCard
                                title="Book Titles"
                                value={totalTitles}
                                description="Unique titles in our collection"
                            />

                            <StatCard
                                title="Total Copies"
                                value={totalCopies}
                                description="Total library inventory"
                            />

                            <StatCard
                                title="Available Copies"
                                value={availableCopies}
                                description="Ready to borrow"
                            />

                            <StatCard
                                title="Borrowed Copies"
                                value={borrowedCopies}
                                description="Currently on loan"
                            />

                        </div>

                    </section>

                    <section className="featured-section">

                        <div className="section-header">
                            <h2>Featured Books</h2>

                            <Link to="/books">
                                View All Books →
                            </Link>
                        </div>

                        {featuredBooks.length === 0 ? (
                            <EmptyState
                                message="No available books at the moment."
                            />
                        ) : (
                            <BookList books={featuredBooks} />
                        )}

                    </section>
                </>
            )}

        </section>
    );
}

export default HomePage;
