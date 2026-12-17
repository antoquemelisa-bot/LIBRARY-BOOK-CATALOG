export interface Book {
    id: number;
    title: string;
    author: string;
    genre: string;
    availability: string;
}

export async function getBooks(): Promise<Book[]> {
    const response = await fetch("http://localhost:3000/api/books");

    if (!response.ok) {
        throw new Error("Failed to retrieve books.");
    }

    return response.json();
}