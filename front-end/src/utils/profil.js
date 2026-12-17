// Affiche dans la console le temps de rendu mesuré par <Profiler> (développement)
export function mesurer(id, phase, duree) {
  if (import.meta.env.DEV) {
    console.log('[profil]', id, phase, duree.toFixed(1) + ' ms')
  }
}
