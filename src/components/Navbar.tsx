
import { NavLink, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

function Navbar() {

    const navigate = useNavigate();

    const { user, token, logout } = useAuthStore();

    function handleLogout() {
        logout();
        navigate("/login", { replace: true });
    }

    return (
        <header>
            <nav
                className="navbar"
                aria-label="Main navigation"
            >
                <NavLink to="/" className="brand">
                    LibraryHub
                </NavLink>

                <div className="nav-links">

                    <NavLink to="/" end>
                        Home
                    </NavLink>

                    <NavLink to="/books">
                        Books
                    </NavLink>

                    {token ? (
                        <>
                            <span className="user-name">
                                Welcome, {user?.name}
                            </span>

                            <button
                                type="button"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <NavLink to="/login">
                            Login
                        </NavLink>
                    )}

                </div>
            </nav>
        </header>
    );
}

export default Navbar;
