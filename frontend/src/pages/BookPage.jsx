import { useEffect, useState } from 'react';
import { getBook } from '../api';
import { euro } from '../demo';

// UC4 Consulter la fiche d'un livre
export default function BookPage({ id, addToCart, isPro, go }) {
  const [book, setBook] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getBook(id).then(setBook).catch(() => setError('Livre introuvable.'));
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!book) return <p className="info">Chargement…</p>;
  return (
    <div className="book-page">
      <div className="cover large">{book.title}</div>
      <div>
        <p className="breadcrumb"><a onClick={() => go('catalogue', book.category)}>Catalogue › {book.category}</a></p>
        <h1>{book.title}</h1>
        <p className="author">par {book.author}</p>
        <h3>Sommaire</h3>
        <p>{book.description}</p>
        <p className="price big">{euro(book.price)}</p>
        {isPro && <p className="info">Prix abonné professionnel : {euro(book.price * 0.9)}</p>}
        <button onClick={() => addToCart(book)}>Ajouter au panier</button>
      </div>
    </div>
  );
}
