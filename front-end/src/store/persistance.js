const CLE = 'novaria-signal'

export function chargerEtat() {
  try {
    const texte = localStorage.getItem(CLE)
    if (texte === null) {
      return undefined
    }
    const sauvegarde = JSON.parse(texte)
    return {
      auth: sauvegarde.auth,
      signalements: { items: sauvegarde.items, statut: 'succes', erreur: null },
    }
  } catch {
    return undefined
  }
}

export function sauvegarderEtat(state) {
  if (state.signalements.statut !== 'succes') {
    return
  }
  try {
    const sauvegarde = { auth: state.auth, items: state.signalements.items }
    localStorage.setItem(CLE, JSON.stringify(sauvegarde))
  } catch {
    // stockage plein ou interdit : on continue sans sauvegarder
  }
}