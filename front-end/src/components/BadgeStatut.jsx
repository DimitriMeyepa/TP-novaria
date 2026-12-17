function classeStatut(statut) {
  if (statut === 'Nouveau') {
    return 'statut-nouveau'
  }
  if (statut === 'En cours') {
    return 'statut-en-cours'
  }
  return 'statut-resolu'
}

function BadgeStatut({ statut }) {
  return <span className={'badge ' + classeStatut(statut)}>{statut}</span>
}

export default BadgeStatut