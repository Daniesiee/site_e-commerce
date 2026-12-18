import { useState } from 'react';
import { createBook } from '../api';
import { commandesDemo, demandesAbonnementDemo, STATUTS, euro } from '../demo';

// UC14 Gérer les rubriques, UC15 Choisir les nouveautés, UC17 Gérer les livres,
// UC18 Valider un abonnement, UC19-UC20 Traiter une commande et changer son statut
export default function AdminPage({ books, categories, reload }) {
  const [tab, setTab] = useState('livres');
  const [form, setForm] = useState({ title: '', author: '', category: categories[0] ?? '', description: '', price: '' });
  const [msg, setMsg] = useState('');

  const addBook = async (e) => {
    e.preventDefault();
    try {
      await createBook({ ...form, price: Number(form.price) });
      setMsg(`« ${form.title} » ajouté au catalogue.`);
      setForm({ ...form, title: '', author: '', description: '', price: '' });
      reload();
    } catch {
      setMsg("Ajout refusé : vérifiez les champs obligatoires.");
    }
  };
  const field = (k, label, props = {}) => (
    <label>{label}<input value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} required {...props} /></label>
  );

  return (
    <div>
      <h2>Administration</h2>
      <div className="tabs">
        {[['livres', 'Livres'], ['rubriques', 'Rubriques et nouveautés'], ['commandes', 'Commandes'], ['abonnements', 'Abonnements']].map(([k, l]) => (
          <a key={k} className={tab === k ? 'active' : ''} onClick={() => setTab(k)}>{l}</a>
        ))}
      </div>

      {tab === 'livres' && (
        <div className="two-cards">
          <form className="form" onSubmit={addBook}>
            <h3>Ajouter un livre</h3>
            {field('title', 'Titre')}
            {field('author', 'Auteur')}
            <label>Rubrique
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {categories.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            {field('description', 'Sommaire')}
            {field('price', 'Prix (€)', { type: 'number', step: '0.01', min: '0' })}
            <button>Enregistrer</button>
            {msg && <p className="success">{msg}</p>}
          </form>
          <div className="form">
            <h3>Catalogue ({books.length} livres)</h3>
            <table>
              <thead><tr><th>Titre</th><th>Rubrique</th><th>Prix</th></tr></thead>
              <tbody>{books.map((b) => <tr key={b.id}><td>{b.title}</td><td>{b.category}</td><td>{euro(b.price)}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'rubriques' && (
        <div className="two-cards">
          <div className="form">
            <h3>Rubriques</h3>
            <table>
              <thead><tr><th>Ordre</th><th>Libellé</th><th>Livres</th><th></th></tr></thead>
              <tbody>
                {categories.map((c, i) => (
                  <tr key={c}><td>{i + 1}</td><td>{c}</td><td>{books.filter((b) => b.category === c).length}</td><td><a>Modifier</a> · <a>Désactiver</a></td></tr>
                ))}
              </tbody>
            </table>
            <div className="row"><input placeholder="Nouvelle rubrique (ex. Jeunesse)" /><button>Créer</button></div>
          </div>
          <div className="form">
            <h3>Nouveautés</h3>
            {books.map((b, i) => (
              <label key={b.id} className="check"><input type="checkbox" defaultChecked={i >= books.length - 3} /> {b.title}</label>
            ))}
            <button>Enregistrer les nouveautés</button>
          </div>
        </div>
      )}

      {tab === 'commandes' && (
        <>
          <table>
            <thead><tr><th>Commande</th><th>Date</th><th>Montant</th><th>Statut</th><th>Changer le statut</th></tr></thead>
            <tbody>
              {commandesDemo.map((c) => (
                <tr key={c.numero}>
                  <td>{c.numero}</td><td>{c.date}</td><td>{euro(c.montant)}</td><td>{c.statut}</td>
                  <td><select defaultValue={c.statut}>{STATUTS.map((s) => <option key={s}>{s}</option>)}</select> <button>Appliquer</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="info">Journal de l'agent IA : 15/12 09:12, commande CMD-2026-0142 passée à « Expédiée », client et marchand notifiés par e-mail.</p>
        </>
      )}

      {tab === 'abonnements' && (
        <table>
          <thead><tr><th>Organisme</th><th>Type</th><th>SIRET</th><th></th></tr></thead>
          <tbody>
            {demandesAbonnementDemo.map((d) => (
              <tr key={d.siret}><td>{d.organisme}</td><td>{d.type}</td><td>{d.siret}</td>
                <td><button>Valider</button> <button className="secondary">Refuser</button></td></tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
