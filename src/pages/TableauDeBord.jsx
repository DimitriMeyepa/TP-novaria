import { Link } from 'react-router'
import StatCard from '../components/StatCard.jsx'
import { signalements } from '../data/signalements.js'

function TableauDeBord() {
  const nbNouveaux = signalements.filter((s) => s.statut === 'Nouveau').length
  const nbEnCours = signalements.filter((s) => s.statut === 'En cours').length
  const nbUrgents = signalements.filter((s) => s.urgent).length

  return (
    <>
      <header className="entete-page">
        <p className="sur-titre">Vue d’ensemble</p>
        <h1>Tableau de bord</h1>
        <p>Les indicateurs clés des signalements de votre commune.</p>
      </header>
      <div className="stats">
        <StatCard libelle="Signalements" valeur={signalements.length} />
        <StatCard libelle="Nouveaux" valeur={nbNouveaux} />
        <StatCard libelle="En cours" valeur={nbEnCours} />
        <StatCard libelle="Urgents" valeur={nbUrgents} />
      </div>
      <p>
        <Link className="lien-principal" to="/signalements">
          Voir tous les signalements <span aria-hidden="true">→</span>
        </Link>
      </p>
    </>
  )
}

export default TableauDeBord