import { useState } from 'react';
import { searchBooks } from '../api';
import BookCard from '../components/BookCard';

// UC6 Rechercher en langage naturel (RAG). Le backend renvoie { answer, sources }.
export default function AssistantPage({ openBook }) {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState('');

  const ask = async (e) => {
    e.preventDefault();
    const q = question.trim();
    if (!q) return;
    setError('');
    try {
      const res = await searchBooks(q);
      setMessages((m) => [...m, { q, answer: res.answer, sources: res.sources }]);
      setQuestion('');
    } catch {
      setError("L'assistant est indisponible, utilisez la recherche classique.");
    }
  };

  return (
    <div className="chat">
      <h2>Assistant de recherche (IA)</h2>
      <p className="info">Décrivez le livre que vous cherchez. L'assistant s'appuie sur les sommaires du catalogue.</p>
      {messages.map((m, i) => (
        <div key={i}>
          <div className="bubble user">{m.q}</div>
          <div className="bubble ai">
            {m.answer}
            <div className="catalog small">
              {m.sources.map((b) => <BookCard key={b.id} book={b} onOpen={openBook} />)}
            </div>
          </div>
        </div>
      ))}
      {error && <p className="error">{error}</p>}
      <form className="form row" onSubmit={ask}>
        <input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Ex. : un roman court sur l'exil" />
        <button>Envoyer</button>
      </form>
    </div>
  );
}
