import { euro } from '../demo';

// UC10 Gérer son panier, UC11 Passer une commande, UC12 Payer
export default function CartPage({ cart, setCart, isPro, setIsPro, go }) {
  const subtotal = cart.reduce((s, l) => s + l.book.price * l.qty, 0);
  const discount = isPro ? subtotal * 0.1 : 0;
  const setQty = (id, qty) =>
    setCart(cart.map((l) => (l.book.id === id ? { ...l, qty } : l)).filter((l) => l.qty > 0));

  if (cart.length === 0)
    return <p className="info">Votre panier est vide. <a onClick={() => go('catalogue')}>Parcourir le catalogue</a></p>;
  return (
    <>
      <h2>Mon panier</h2>
      <table>
        <thead><tr><th>Livre</th><th>Prix</th><th>Quantité</th><th>Sous-total</th></tr></thead>
        <tbody>
          {cart.map((l) => (
            <tr key={l.book.id}>
              <td>{l.book.title}</td><td>{euro(l.book.price)}</td>
              <td><input type="number" min="0" value={l.qty} onChange={(e) => setQty(l.book.id, Number(e.target.value))} style={{ width: 70 }} /></td>
              <td>{euro(l.book.price * l.qty)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="summary">
        <label className="check"><input type="checkbox" checked={isPro} onChange={() => setIsPro(!isPro)} /> Client professionnel abonné</label>
        <p>Sous-total : {euro(subtotal)}</p>
        {isPro && <p>Remise abonné (10 %) : -{euro(discount)}</p>}
        <p className="price big">Total : {euro(subtotal - discount)}</p>
        <button onClick={() => { setCart([]); go('commandes'); }}>Valider et payer</button>
        <p className="info">Paiement sécurisé chez notre prestataire de paiement (simulé).</p>
      </div>
    </>
  );
}
