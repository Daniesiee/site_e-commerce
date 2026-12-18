// Client HTTP vers l'API Spring Boot.
// En dev, Vite redirige /api vers http://localhost:8080 (voir vite.config.js).
const BASE_URL = import.meta.env.VITE_API_URL ?? '';

async function request(path, options) {
  const res = await fetch(`${BASE_URL}${path}`, options);
  if (!res.ok) {
    throw new Error(`Erreur API ${res.status}`);
  }
  return res.json();
}

// UC2 : catalogue, filtré par rubrique si besoin
export const getBooks = (category) =>
  request(category ? `/api/books?category=${encodeURIComponent(category)}` : '/api/books');

// UC4 : fiche d'un livre
export const getBook = (id) => request(`/api/books/${id}`);

// UC17 : ajout d'un livre par le marchand
export const createBook = (book) =>
  request('/api/books', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(book),
  });

// UC6 : recherche en langage naturel (RAG simulé côté backend pour l'instant)
export const searchBooks = (query) =>
  request(`/api/search?q=${encodeURIComponent(query)}`);
