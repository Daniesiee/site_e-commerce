import BookCard from '../components/BookCard';
import { nouveautes } from '../demo';

// UC1 Consulter la présentation, UC3 Consulter les nouveautés
export default function HomePage({ books, go, openBook }) {
  return (
    <>
      <section className="hero">
        <h1>La maison d'édition Digital Books, partout dans le monde</h1>
        <p>
          Romans, poésie, éducation et culture : commandez nos ouvrages en direct. Professionnels,
          abonnez-vous et bénéficiez de 10 % de remise sur chaque livre.
        </p>
        <div className="row">
          <button onClick={() => go('catalogue')}>Parcourir le catalogue</button>
          <button className="secondary" onClick={() => go('assistant')}>Demander à l'assistant IA</button>
        </div>
      </section>
      <h2>Nouveautés</h2>
      <section className="catalog">
        {nouveautes(books).map((b) => <BookCard key={b.id} book={b} onOpen={openBook} isNew />)}
      </section>
    </>
  );
}
