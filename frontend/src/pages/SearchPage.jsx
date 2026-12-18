import { useState } from 'react';
import { getBooks } from '../api';
import { euro } from '../demo';

// UC5 Rechercher un livre par titre, auteur ou catégorie
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const FIELDS = { titre: 'title', auteur: 'author', catégorie: 'category' };

export default function SearchPage({ openBook }) {
  const [critere, setCritere] = useState('titre');
  const [q, setQ] = useState('');
  const [results, setResults] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (q.trim().length < 2) return;
    // Filtre côté client en attendant l'endpoint /api/search?critere= prévu en conception
    const all = await getBooks();
    setResults(all.filter((b) => norm(b[FIELDS[critere]]).includes(norm(q.trim()))));
  };

  return (
    <>
      <h2>Rechercher un livre</h2>
      <form className="form row" onSubmit={onSubmit}>
        <select value={critere} onChange={(e) => setCritere(e.target.value)}>
          {Object.keys(FIELDS).map((k) => <option key={k} value={k}>Par {k}</option>)}
        </select>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Au moins 2 caractères" />
        <button>Rechercher</button>
      </form>
      {results && (
        <>
          <p className="info">{results.length} résultat(s)</p>
          <table>
            <thead><tr><th>Titre</th><th>Auteur</th><th>Rubrique</th><th>Prix</th><th></th></tr></thead>
            <tbody>
              {results.map((b) => (
                <tr key={b.id}>
                  <td>{b.title}</td><td>{b.author}</td><td>{b.category}</td><td>{euro(b.price)}</td>
                  <td><a onClick={() => openBook(b)}>Voir la fiche</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </>
  );
}
