
import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <header>
            <nav className="navbar" aria-label="Main navigation">
                <NavLink to="/">LibraryHub</NavLink>

                <div className="nav-links">
                    <NavLink to="/" end>Home</NavLink>
                    <NavLink to="/books">Books</NavLink>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
