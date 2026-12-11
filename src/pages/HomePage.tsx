
import { Link } from "react-router-dom";

function HomePage() {
    return (
        <section className="home-page">
            <h1>Welcome to LibraryHub</h1>

            <p>
                Discover, explore and borrow books from
                our digital library.
            </p>

            <Link to="/books">Browse Books</Link>
        </section>
    );
}

export default HomePage;
