import { useEffect, useState } from 'react';
import { getBooks, searchBooks } from './api';
import './App.css';

function BookCard({ book }) {
  return (
    <article className="book">
      <span className="category">{book.category}</span>
      <h3>{book.title}</h3>
      <p className="author">{book.author}</p>
      <p>{book.description}</p>
      <p className="price">{Number(book.price).toFixed(2)} €</p>
    </article>
  );
}

export default function App() {
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    getBooks()
      .then(setBooks)
      .catch(() => setError("Impossible de joindre l'API. Le backend est-il lancé sur le port 8080 ?"));
  }, []);

  const onSearch = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (!query.trim()) {
        setAnswer('');
        setBooks(await getBooks());
        return;
      }
      const result = await searchBooks(query.trim());
      setAnswer(result.answer);
      setBooks(result.sources);
    } catch {
      setError('La recherche a échoué.');
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Digital Books</h1>
        <p>Plateforme de livres numériques</p>
      </header>

      <form className="search" onSubmit={onSearch}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher un livre, un auteur, un thème…"
        />
        <button type="submit">Rechercher</button>
      </form>

      {error && <p className="error">{error}</p>}
      {answer && <p className="answer">{answer}</p>}

      <section className="catalog">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </section>
    </div>
  );
}
