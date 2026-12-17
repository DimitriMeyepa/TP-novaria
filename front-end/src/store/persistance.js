const CLE = 'novaria-session'

export function chargerSession() {
  try {
    const texte = sessionStorage.getItem(CLE)
    if (texte === null) {
      return undefined
    }
    const session = JSON.parse(texte)
    return { auth: { ...session, statut: 'succes', erreur: null } }
  } catch {
    return undefined
  }
}

export function sauvegarderSession(auth) {
  try {
    if (auth.token === null) {
      sessionStorage.removeItem(CLE)
    } else {
      const session = { agent: auth.agent, token: auth.token }
      sessionStorage.setItem(CLE, JSON.stringify(session))
    }
  } catch {
    // stockage indisponible : on continue sans sauvegarder
  }
}