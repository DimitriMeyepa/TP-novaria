import { useState } from 'react'

function Connexion({ onConnexion }) {
  const [nomSaisi, setNomSaisi] = useState('')

  function valider(event) {
    event.preventDefault()
    if (nomSaisi.trim() !== '') {
      onConnexion(nomSaisi.trim())
    }
  }

  return (
    <div className="connexion">
      <header className="entete">
        <h1>Novaria Signal</h1>
        <p>Accès réservé aux agents des services municipaux</p>
      </header>
      <main>
        <form className="formulaire" onSubmit={valider}>
          <h2>Bienvenue</h2>
          <p className="aide">Connectez-vous pour gérer les signalements de votre commune.</p>
          <label htmlFor="nom">Nom de l’agent</label>
          <input
            id="nom"
            type="text"
            value={nomSaisi}
            onChange={(event) => setNomSaisi(event.target.value)}
            placeholder="Ex. Camille Martin"
            autoComplete="name"
          />
          <button type="submit">Se connecter</button>
        </form>
      </main>
    </div>
  )
}

export default Connexion