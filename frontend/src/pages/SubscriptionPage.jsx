import { useState } from 'react';

// UC9 S'abonner (client professionnel)
export default function SubscriptionPage() {
  const [sent, setSent] = useState(false);
  return (
    <form className="form narrow" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <h2>Abonnement professionnel</h2>
      <p className="info">Établissements scolaires, universités, entreprises et associations : 10 % de remise sur chaque livre pendant un an.</p>
      <label>Raison sociale<input defaultValue="Lycée Victor Hugo" /></label>
      <label>Type d'organisme
        <select><option>Établissement scolaire</option><option>Université</option><option>Entreprise</option><option>Association</option></select>
      </label>
      <label>SIRET<input defaultValue="193 500 123 00017" pattern="[0-9 ]{14,17}" /></label>
      <label>Adresse de facturation<input defaultValue="12 rue des Écoles, 75005 Paris" /></label>
      <button>Demander l'abonnement</button>
      {sent && <p className="success">Demande envoyée : le marchand la validera sous 48 heures.</p>}
    </form>
  );
}
