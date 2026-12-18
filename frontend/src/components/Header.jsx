export default function Header({ go, categories, cartCount, user }) {
  return (
    <header className="topbar">
      <div className="logo" onClick={() => go('accueil')}>Digital<span>Books</span></div>
      <nav>
        <a onClick={() => go('accueil')}>Présentation</a>
        <div className="dropdown">
          <a onClick={() => go('catalogue')}>Catalogue ▾</a>
          <div className="dropdown-menu">
            {categories.map((c) => (
              <a key={c} onClick={() => go('catalogue', c)}>{c}</a>
            ))}
          </div>
        </div>
        <a onClick={() => go('accueil')}>Nouveautés</a>
        <a onClick={() => go('recherche')}>Recherche</a>
        <a onClick={() => go('assistant')}>Assistant IA</a>
        <a onClick={() => go('abonnement')}>S'abonner</a>
      </nav>
      <div className="actions">
        {user?.role === 'ADMIN' && <a onClick={() => go('admin')}>Administration</a>}
        <a onClick={() => go(user ? 'commandes' : 'connexion')}>{user ? user.nom : 'Mon compte'}</a>
        <a className="cart-btn" onClick={() => go('panier')}>Panier ({cartCount})</a>
      </div>
    </header>
  );
}
