// Client HTTP minimal vers l'API Spring Boot.
// En dev, Vite redirige /api vers http://localhost:8080 (voir vite.config.js).
const BASE_URL = import.meta.env.VITE_API_URL ?? '';

async function request(path) {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) {
    throw new Error(`Erreur API ${res.status}`);
  }
  return res.json();
}

export const getBooks = () => request('/api/books');

export const searchBooks = (query) =>
  request(`/api/search?q=${encodeURIComponent(query)}`);
