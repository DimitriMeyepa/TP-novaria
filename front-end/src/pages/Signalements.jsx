import { Profiler, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { chargerSignalements } from '../store/signalementsSlice.js'
import {
  selectErreurAction,
  selectErreurSignalements,
  selectSignalements,
  selectStatutSignalements,
} from '../store/selectors.js'
import { mesurer } from '../utils/profil.js'
import FiltreStatut from '../components/FiltreStatut.jsx'
import SignalementCard from '../components/SignalementCard.jsx'

function Signalements() {
  const dispatch = useDispatch()
  const signalements = useSelector(selectSignalements)
  const statut = useSelector(selectStatutSignalements)
  const erreur = useSelector(selectErreurSignalements)
  const erreurAction = useSelector(selectErreurAction)
  const [statutChoisi, setStatutChoisi] = useState('Tous')
  const [recherche, setRecherche] = useState('')

  if (statut === 'chargement') {
    return <p className="chargement" role="status">Chargement des signalements…</p>
  }

  if (statut === 'erreur') {
    return (
      <div className="erreur" role="alert">
        <p>Impossible de charger les signalements : {erreur}</p>
        <button type="button" onClick={() => dispatch(chargerSignalements())}>
          Réessayer
        </button>
      </div>
    )
  }

  const signalementsAffiches = signalements
    .filter((s) => statutChoisi === 'Tous' || s.statut === statutChoisi)
    .filter((s) => s.titre.toLowerCase().includes(recherche.toLowerCase()))

  return (
    <>
      {erreurAction && <p className="erreur" role="alert">{erreurAction}</p>}
      <div className="outils">
        <input
          type="text"
          placeholder="Rechercher un signalement…"
          aria-label="Rechercher un signalement"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>
      <FiltreStatut statutChoisi={statutChoisi} onChoisir={setStatutChoisi} />
      <p className="resume" role="status">
        {signalementsAffiches.length} signalement(s) affiché(s)
      </p>
      <Profiler id="liste" onRender={mesurer}>
        <div className="liste">
          {signalementsAffiches.map((s) => (
            <SignalementCard key={s.id} signalement={s} />
          ))}
        </div>
      </Profiler>
    </>
  )
}

export default Signalements
