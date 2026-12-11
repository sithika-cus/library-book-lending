import type {
    LoginCredentials,
    AuthResponse
} from "../types/User";

export async function login(
    credentials: LoginCredentials
): Promise<AuthResponse> {

    await new Promise((resolve) =>
    setTimeout(resolve, 800)
);

if (
    credentials.email !== "admin@libraryhub.com" ||
    credentials.password !== "Library123"
) {
    throw new Error("Invalid email or password.");
}
return {
    user: {
        id: 1,
        name: "Library Administrator",
        email: credentials.email
    },
    token: `demo-token-${crypto.randomUUID()}`
};
}