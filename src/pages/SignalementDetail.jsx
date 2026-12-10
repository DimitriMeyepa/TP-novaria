import { Link, useParams } from 'react-router'
import BadgeStatut from '../components/BadgeStatut.jsx'
import { signalements } from '../data/signalements.js'

function SignalementDetail() {
  const { id } = useParams()
  const signalement = signalements.find((s) => s.id === id)

  if (!signalement) {
    return (
      <section className="encadre">
        <h1>Signalement introuvable</h1>
        <p>Aucun signalement ne porte la référence {id}.</p>
        <Link to="/signalements">Retour à la liste</Link>
      </section>
    )
  }

  return (
    <article className="carte detail">
      <h1>{signalement.titre}</h1>
      <p className="categorie">
        {signalement.categorie} · {signalement.quartier}
      </p>
      <p>
        <BadgeStatut statut={signalement.statut} />{' '}
        {signalement.urgent && <span className="badge badge-urgent">Urgent</span>}
      </p>
      <p className="description">{signalement.description}</p>
      <p>Signalé il y a {signalement.anciennete} jour(s).</p>
      <p>Photo jointe : {signalement.photo ? 'oui' : 'non'}</p>
      <Link to="/signalements">← Retour à la liste</Link>
    </article>
  )
}

export default SignalementDetail