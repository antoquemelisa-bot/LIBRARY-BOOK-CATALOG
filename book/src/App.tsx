import { useEffect, useState } from "react";
import { getBooks, type Book } from "./services/api";
import "./App.css";

function App() {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadBooks() {
            try {
                const data = await getBooks();
                setBooks(data);
            } catch {
                setError("Cannot connect to the API. Make sure the backend is running.");
            } finally {
                setLoading(false);
            }
        }

        loadBooks();
    }, []);

    return (
        <div className="catalog">
            <header className="catalog-header">
                <h1>Welcom hiram ka libro?</h1>
                <p>dali</p>
            </header>

            <main>
                <h2>Book Collection</h2>
                <p>Hi student</p>

                {loading && <p>Loading books...</p>}
                {error && <p role="alert">{error}</p>}

                {!loading && !error && (
                    <>
                        <p>Total books: {books.length}</p>

                        <div className="book-grid">
                            {books.map((book) => (
                                <article className="book-card" key={book.id}>
                                    <small>Book ID: {book.id}</small>
                                    <h3>{book.title}</h3>
                                    <p><strong>Author:</strong> {book.author}</p>
                                    <p><strong>Genre:</strong> {book.genre}</p>
                                    <span className={
                                        book.availability === "Available"
                                            ? "status available"
                                            : "status borrowed"
                                    }>
                                        {book.availability}
                                    </span>
                                </article>
                            ))}
                        </div>

                        {books.length === 0 && <p>No books found.</p>}
                    </>
                )}
            </main>
        </div>
    );
}

export default App;