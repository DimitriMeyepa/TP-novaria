import { Link } from 'react-router'
import StatCard from '../components/StatCard.jsx'
import { signalements } from '../data/signalements.js'

function TableauDeBord() {
  const nbNouveaux = signalements.filter((s) => s.statut === 'Nouveau').length
  const nbEnCours = signalements.filter((s) => s.statut === 'En cours').length
  const nbUrgents = signalements.filter((s) => s.urgent).length

  return (
    <>
      <div className="stats">
        <StatCard libelle="Signalements" valeur={signalements.length} />
        <StatCard libelle="Nouveaux" valeur={nbNouveaux} />
        <StatCard libelle="En cours" valeur={nbEnCours} />
        <StatCard libelle="Urgents" valeur={nbUrgents} />
      </div>
      <p>
        <Link to="/signalements">Voir tous les signalements</Link>
      </p>
    </>
  )
}

export default TableauDeBord