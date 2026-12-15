import { signalements } from '../data/signalements.js'

const PANNE = false

export function recupererSignalements() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (PANNE) {
        reject(new Error('Serveur indisponible'))
      } else {
        resolve(signalements.map((s) => ({ ...s })))
      }
    }, 800)
  })
}