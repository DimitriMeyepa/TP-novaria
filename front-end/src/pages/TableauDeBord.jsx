import { Link } from 'react-router'
import StatCard from '../components/StatCard.jsx'
import { useSelector } from 'react-redux'
import { selectStatistiques, selectStatutSignalements } from '../store/selectors.js'

function TableauDeBord() {
  const statut = useSelector(selectStatutSignalements)
  const { total, nouveaux, enCours, urgents } = useSelector(selectStatistiques)

  if (statut !== 'succes') {
    return <p className="chargement" role="status">Chargement…</p>
  }

  return (
    <>
      <div className="stats">
        <StatCard libelle="Signalements" valeur={total} />
        <StatCard libelle="Nouveaux" valeur={nouveaux} />
        <StatCard libelle="En cours" valeur={enCours} />
        <StatCard libelle="Urgents" valeur={urgents} />
      </div>
      <p>
        <Link to="/signalements">Voir tous les signalements</Link>
      </p>
    </>
  )
}

export default TableauDeBord