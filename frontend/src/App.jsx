import { useCallback, useEffect, useState } from 'react';
import { getBooks } from './api';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import BookPage from './pages/BookPage';
import SearchPage from './pages/SearchPage';
import AssistantPage from './pages/AssistantPage';
import LoginPage from './pages/LoginPage';
import SubscriptionPage from './pages/SubscriptionPage';
import CartPage from './pages/CartPage';
import OrdersPage from './pages/OrdersPage';
import AdminPage from './pages/AdminPage';
import './App.css';

// Navigation par ancre (#catalogue, #livre/3...) : pas de dépendance supplémentaire.
function readHash() {
  const [page, param] = window.location.hash.slice(1).split('/');
  return { page: page || 'accueil', param: param ? decodeURIComponent(param) : null };
}

export default function App() {
  const [route, setRoute] = useState(readHash);
  const [books, setBooks] = useState([]);
  const [error, setError] = useState('');
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [isPro, setIsPro] = useState(false);

  const reload = useCallback(() => {
    getBooks()
      .then((b) => { setBooks(b); setError(''); })
      .catch(() => setError("Impossible de joindre l'API. Le backend est-il lancé sur le port 8080 ?"));
  }, []);

  useEffect(() => {
    reload();
    const onHash = () => setRoute(readHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [reload]);

  const go = (page, param) => {
    window.location.hash = param ? `${page}/${encodeURIComponent(param)}` : page;
    window.scrollTo(0, 0);
  };
  const openBook = (b) => go('livre', b.id);
  const addToCart = (book) => {
    const line = cart.find((l) => l.book.id === book.id);
    setCart(line ? cart.map((l) => (l === line ? { ...l, qty: l.qty + 1 } : l)) : [...cart, { book, qty: 1 }]);
    go('panier');
  };
  const login = (u) => { setUser(u); setIsPro(u.role === 'PROFESSIONNEL'); go(u.role === 'ADMIN' ? 'admin' : 'accueil'); };

  // Les rubriques sont déduites des livres en base : la liste n'est pas figée (UC2, RG1)
  const categories = [...new Set(books.map((b) => b.category))].sort((a, b) => a.localeCompare(b));

  const pages = {
    accueil: () => <HomePage books={books} go={go} openBook={openBook} />,
    catalogue: () => (
      <CatalogPage categories={categories} category={route.param} setCategory={(c) => go('catalogue', c)} openBook={openBook} />
    ),
    livre: () => <BookPage id={route.param} addToCart={addToCart} isPro={isPro} go={go} />,
    recherche: () => <SearchPage openBook={openBook} />,
    assistant: () => <AssistantPage openBook={openBook} />,
    connexion: () => <LoginPage login={login} />,
    abonnement: () => <SubscriptionPage />,
    panier: () => <CartPage cart={cart} setCart={setCart} isPro={isPro} setIsPro={setIsPro} go={go} />,
    commandes: () => <OrdersPage />,
    admin: () => <AdminPage books={books} categories={categories} reload={reload} />,
  };
  const Page = pages[route.page] ?? pages.accueil;

  return (
    <div className="page">
      <Header go={go} categories={categories} cartCount={cart.reduce((s, l) => s + l.qty, 0)} user={user} />
      <main>
        {error && <p className="error">{error}</p>}
        <Page />
      </main>
      <footer>© 2026 Digital Books · Mentions légales · Données personnelles · Site réalisé par Token</footer>
    </div>
  );
}
