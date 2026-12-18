import { useEffect, useState } from 'react';
import { getBooks } from '../api';
import BookCard from '../components/BookCard';

// UC2 Consulter le catalogue par rubrique : les rubriques viennent de la base (liste dynamique)
export default function CatalogPage({ categories, category, setCategory, openBook }) {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getBooks(category).then(setBooks).catch(() => setError('Catalogue indisponible.'));
  }, [category]);

  return (
    <div className="two-cols">
      <aside>
        <h3>Rubriques</h3>
        <a className={!category ? 'active' : ''} onClick={() => setCategory(null)}>Tous les livres</a>
        {categories.map((c) => (
          <a key={c} className={c === category ? 'active' : ''} onClick={() => setCategory(c)}>{c}</a>
        ))}
      </aside>
      <section>
        <h2>{category ?? 'Tous les livres'}</h2>
        {error && <p className="error">{error}</p>}
        {!error && books.length === 0 && <p className="info">Aucun livre dans cette rubrique pour le moment.</p>}
        <div className="catalog">
          {books.map((b) => <BookCard key={b.id} book={b} onOpen={openBook} />)}
        </div>
      </section>
    </div>
  );
}
