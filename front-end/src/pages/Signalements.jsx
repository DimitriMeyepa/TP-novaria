import { useState } from 'react'
import FiltreStatut from '../components/FiltreStatut.jsx'
import SignalementCard from '../components/SignalementCard.jsx'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectSignalements,
  selectStatutSignalements,
  selectErreurSignalements,
  selectErreurAction,
} from '../store/selectors.js'
import { chargerSignalements } from '../store/signalementsSlice.js'

function Signalements() {
  const signalements = useSelector(selectSignalements)
  const dispatch = useDispatch()
  const statut = useSelector(selectStatutSignalements)
  const erreur = useSelector(selectErreurSignalements)
  const erreurAction = useSelector(selectErreurAction)
  const [statutChoisi, setStatutChoisi] = useState('Tous')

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

  const signalementsAffiches =
    statutChoisi === 'Tous'
      ? signalements
      : signalements.filter((s) => s.statut === statutChoisi)

  return (
    <>
      {erreurAction && <p className="erreur" role="alert">{erreurAction}</p>}
      <FiltreStatut statutChoisi={statutChoisi} onChoisir={setStatutChoisi} />
      <p className="resume" role="status">
        {signalementsAffiches.length} signalement(s) affiché(s)
      </p>
      <div className="liste">
        {signalementsAffiches.map((signalement) => (
          <SignalementCard key={signalement.id} signalement={signalement} />
        ))}
      </div>
    </>
  )
}

export default Signalements