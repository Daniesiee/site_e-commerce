// Données de démonstration pour les écrans dont l'API n'existe pas encore
// (comptes, abonnements, commandes). À remplacer par les appels REST
// prévus dans le dossier de conception (/api/orders, /api/subscriptions...).

export const STATUTS = ['En attente de paiement', 'Payée', 'En préparation', 'Expédiée', 'Livrée', 'Annulée'];

export const commandesDemo = [
  {
    numero: 'CMD-2026-0142', date: '14/12/2026', montant: 36.4, statut: 'Expédiée',
    historique: [['Payée', '14/12 10:02'], ['En préparation', '14/12 15:30'], ['Expédiée', '15/12 09:12']],
  },
  {
    numero: 'CMD-2026-0157', date: '17/12/2026', montant: 29.9, statut: 'Payée',
    historique: [['Payée', '17/12 18:45']],
  },
];

export const demandesAbonnementDemo = [
  { organisme: 'Lycée Victor Hugo', type: 'Établissement scolaire', siret: '193 500 123 00017' },
];

export const euro = (n) => Number(n).toFixed(2).replace('.', ',') + ' €';

// Tant que le champ "nouveauté" n'existe pas en base, les 3 derniers livres ajoutés font office de nouveautés.
export const nouveautes = (livres) => [...livres].sort((a, b) => b.id - a.id).slice(0, 3);
