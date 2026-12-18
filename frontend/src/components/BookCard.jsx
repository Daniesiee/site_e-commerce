import { euro } from '../demo';

export default function BookCard({ book, onOpen, isNew }) {
  return (
    <article className="book" onClick={() => onOpen(book)}>
      <div className="cover">{book.title}</div>
      {isNew && <span className="badge">Nouveauté</span>}
      <span className="category">{book.category}</span>
      <h3>{book.title}</h3>
      <p className="author">{book.author}</p>
      <p className="price">{euro(book.price)}</p>
    </article>
  );
}
