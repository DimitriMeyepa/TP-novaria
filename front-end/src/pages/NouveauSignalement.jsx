import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { creerSignalement } from '../store/signalementsSlice.js'
import { selectSignalements, selectErreurAction } from '../store/selectors.js'

function NouveauSignalement() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const signalements = useSelector(selectSignalements)
  const erreurAction = useSelector(selectErreurAction)

  const quartiers = useMemo(
    () => [...new Set(signalements.map((s) => s.quartier))],
    [signalements],
  )

  const [titre, setTitre] = useState('')
  const [quartier, setQuartier] = useState('')
  const [urgent, setUrgent] = useState(false)
  const [erreur, setErreur] = useState('')

  async function valider(event) {
    event.preventDefault()
    if (titre.trim() === '') {
      setErreur('Le titre est obligatoire.')
      return
    }
    const resultat = await dispatch(
      creerSignalement({
        titre: titre.trim(),
        quartier: quartier || quartiers[0],
        urgent,
        categorie: 'Voirie',
        statut: 'Nouveau',
        photo: false,
        description: 'Signalement créé depuis le tableau de bord.',
      }),
    )
    if (creerSignalement.fulfilled.match(resultat)) {
      navigate('/signalements')
    }
  }

  return (
    <section>
      <h1>Nouveau signalement</h1>
      <form className="formulaire-ajout" onSubmit={valider}>
        <label htmlFor="titre">Titre</label>
        <input
          id="titre"
          type="text"
          value={titre}
          onChange={(e) => {
            setTitre(e.target.value)
            setErreur('')
          }}
        />

        <label htmlFor="quartier">Quartier</label>
        <select
          id="quartier"
          value={quartier || quartiers[0]}
          onChange={(e) => setQuartier(e.target.value)}
        >
          {quartiers.map((q) => (
            <option key={q}>{q}</option>
          ))}
        </select>

        <label htmlFor="urgent">
          <input
            id="urgent"
            type="checkbox"
            checked={urgent}
            onChange={(e) => setUrgent(e.target.checked)}
          />{' '}
          Urgent
        </label>

        <button type="submit">Créer</button>
      </form>
      {erreur && <p className="erreur" role="alert">{erreur}</p>}
      {erreurAction && <p className="erreur" role="alert">{erreurAction}</p>}
    </section>
  )
}

export default NouveauSignalement