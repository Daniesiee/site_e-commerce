import { commandesDemo, STATUTS, euro } from '../demo';

// UC13 Suivre ses commandes (données de démonstration)
export default function OrdersPage() {
  return (
    <>
      <h2>Mes commandes</h2>
      {commandesDemo.map((c) => (
        <div key={c.numero} className="order">
          <div className="order-head">
            <b>{c.numero}</b><span>{c.date}</span><span>{euro(c.montant)}</span><span className="status">{c.statut}</span>
          </div>
          <ol className="timeline">
            {STATUTS.slice(1, 5).map((s) => {
              const step = c.historique.find((h) => h[0] === s);
              return <li key={s} className={step ? 'done' : ''}>{s}<small>{step?.[1] ?? ''}</small></li>;
            })}
          </ol>
          <p className="info">Notifications envoyées par l'agent IA à chaque changement de statut.</p>
        </div>
      ))}
    </>
  );
}
