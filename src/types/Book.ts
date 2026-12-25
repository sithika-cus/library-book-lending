export interface Book {
    id: number;
    title: string;
    author: string;
    isbn: string;
    category: string;
    publishedYear: number;
    description: string;
    totalCopies: number;
    availableCopies: number;
    coverImage?: string;

}