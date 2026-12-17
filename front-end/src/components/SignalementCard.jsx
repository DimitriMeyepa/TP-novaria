import { Link } from 'react-router'
import { useDispatch } from 'react-redux'
import { memo } from 'react'
import { changerStatut } from '../store/signalementsSlice.js'
import BadgeStatut from './BadgeStatut.jsx'

function SignalementCard({ signalement }) {
  const dispatch = useDispatch()

  return (
    <article className="carte">
      <h2>{signalement.titre}</h2>
      <p className="categorie">
        {signalement.categorie} · {signalement.quartier}
      </p>
      <p>
        <BadgeStatut statut={signalement.statut} />{' '}
        <span className={signalement.urgent ? 'badge badge-urgent' : 'badge badge-normal'}>
          {signalement.urgent ? 'Urgent' : 'Normal'}
        </span>
      </p>
      <Link to={'/signalements/' + signalement.id}>Voir le détail</Link>
      <div className="actions">
        <button
          type="button"
          disabled={signalement.statut !== 'Nouveau'}
          onClick={() => dispatch(changerStatut({ id: signalement.id, statut: 'En cours' }))}
        >
          Prendre en charge
        </button>
        <button
          type="button"
          disabled={signalement.statut !== 'En cours'}
          onClick={() => dispatch(changerStatut({ id: signalement.id, statut: 'Résolu' }))}
        >
          Résoudre
        </button>
      </div>
    </article>
  )
}

export default memo(SignalementCard)