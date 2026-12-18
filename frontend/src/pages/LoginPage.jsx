import { useState } from 'react';

// UC7 Créer un compte, UC8 S'authentifier (simulé : l'API d'authentification arrive au sprint 2)
export default function LoginPage({ login }) {
  const [email, setEmail] = useState('client@exemple.fr');
  const [pro, setPro] = useState(false);
  const submit = (role) => (e) => {
    e.preventDefault();
    login({ nom: email.split('@')[0], email, role });
  };
  return (
    <div className="two-cards">
      <form className="form" onSubmit={submit('CLIENT')}>
        <h2>Se connecter</h2>
        <label>E-mail<input value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label>Mot de passe<input type="password" defaultValue="motdepasse" /></label>
        <button>Connexion</button>
        <button type="button" className="secondary" onClick={submit('ADMIN')}>Connexion administrateur (démo)</button>
      </form>
      <form className="form" onSubmit={submit(pro ? 'PROFESSIONNEL' : 'CLIENT')}>
        <h2>Créer un compte</h2>
        <label>Nom<input /></label>
        <label>Prénom<input /></label>
        <label>E-mail<input /></label>
        <label>Mot de passe (12 caractères minimum)<input type="password" minLength={12} /></label>
        <label className="check"><input type="checkbox" checked={pro} onChange={() => setPro(!pro)} /> Je suis un professionnel</label>
        <button>Créer mon compte</button>
      </form>
    </div>
  );
}
