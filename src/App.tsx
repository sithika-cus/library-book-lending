
import { HashRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import "./App.css";
import HomePage from "./pages/HomePage";
import BooksPage from "./pages/BooksPage";
import BookDetailsPage from "./pages/BookDetailsPage";
import AddBookPage from "./pages/AddBookPage";
import EditBookPage from "./pages/EditBookPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<MainLayout />}>

                    <Route index element={<HomePage />} />

                    <Route
                        path="books"
                        element={<BooksPage />}
                    />

                    <Route
                        path="books/:id"
                        element={<BookDetailsPage />}
                    />

                    <Route
                        path="login"
                        element={<LoginPage />}
                    />

                    <Route element={<ProtectedRoute />}>

                        <Route
                            path="books/add"
                            element={<AddBookPage />}
                        />

                        <Route
                            path="books/:id/edit"
                            element={<EditBookPage />}
                        />

                    </Route>

                    <Route
                        path="*"
                        element={<NotFoundPage />}
                    />

                </Route>
            </Routes>
        </HashRouter>
    );
}

export default App;
