import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useDispatch } from 'react-redux'
import { connecter } from '../store/authSlice.js'

function Connexion() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [nomSaisi, setNomSaisi] = useState('')
  const [motDePasse, setMotDePasse] = useState('')

  function valider(event) {
    event.preventDefault()
    if (nomSaisi.trim() !== '' && motDePasse !== '') {
      dispatch(connecter(nomSaisi.trim()))
      navigate('/')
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
            autoComplete="name"
            required
          />
          <label htmlFor="mot-de-passe">Mot de passe</label>
          <input
            id="mot-de-passe"
            type="password"
            value={motDePasse}
            onChange={(event) => setMotDePasse(event.target.value)}
            autoComplete="current-password"
            required
          />
          <button type="submit">Se connecter</button>
        </form>
      </main>
    </div>
  )
}

export default Connexion