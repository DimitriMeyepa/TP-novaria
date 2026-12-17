import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { seConnecter } from '../store/authSlice.js'
import { chargerSignalements } from '../store/signalementsSlice.js'
import { selectStatutConnexion, selectErreurConnexion } from '../store/selectors.js'

function Connexion() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const statut = useSelector(selectStatutConnexion)
  const erreur = useSelector(selectErreurConnexion)
  const [nomSaisi, setNomSaisi] = useState('')
  const [motDePasse, setMotDePasse] = useState('')

  async function valider(event) {
    event.preventDefault()
    const identifiants = { nom: nomSaisi.trim(), motDePasse }
    const resultat = await dispatch(seConnecter(identifiants))
    if (seConnecter.fulfilled.match(resultat)) {
      dispatch(chargerSignalements())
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
          {erreur && <p className="erreur" role="alert">{erreur}</p>}
          <button type="submit" disabled={statut === 'chargement'}>
            Se connecter
          </button>
        </form>
      </main>
    </div>
  )
}

export default Connexion