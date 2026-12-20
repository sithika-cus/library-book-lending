import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import { useAuthStore } from "../store/authStore";

describe("ProtectedRoute component", () => {

    beforeEach(() => {
        useAuthStore.getState().logout();
    });

    afterEach(() => {
        useAuthStore.getState().logout();
        useAuthStore.persist.clearStorage();
    });

    it("redirects unauthenticated users to the login page", () => {
        render(
            <MemoryRouter initialEntries={["/books/add"]}>
                <Routes>
                    <Route element={<ProtectedRoute />}>
                        <Route
                            path="/books/add"
                            element={<h1>Add New Book</h1>}
                        />
                    </Route>

                    <Route
                        path="/login"
                        element={<h1>Login Page</h1>}
                    />
                </Routes>
            </MemoryRouter>
        );

        expect(
            screen.getByRole("heading", {
                name: "Login Page",
            })
        ).toBeInTheDocument();

        expect(
            screen.queryByRole("heading", {
                name: "Add New Book",
            })
        ).not.toBeInTheDocument();
    });

});