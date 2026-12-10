import { Link } from 'react-router'
import BadgeStatut from './BadgeStatut.jsx'

function SignalementCard({ signalement }) {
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
    </article>
  )
}

export default SignalementCard