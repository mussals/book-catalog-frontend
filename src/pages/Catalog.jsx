import { useState, useEffect } from "react";
import BookCard from "../components/BookCard";

function Catalog() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/books")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load books");
        }
        return response.json();
      })
      .then((data) => {
        setBooks(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  function handleAddToCart(book) {
    console.log("Add to cart:", book.id);
  }

  return (
    <main>
      <div className="catalog-heading">
        <h1>Find Your Next Favorite</h1>
        <p>Explore our catalog</p>
      </div>

      {loading && <p>Loading books...</p>}
      {error && <p role="alert">Could not load the catalog: {error}</p>}
      {!loading && !error && books.length === 0 && (
        <p>No books are available yet.</p>
      )}
      {!loading && !error && books.length > 0 && (
        <div className="book-grid">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default Catalog;