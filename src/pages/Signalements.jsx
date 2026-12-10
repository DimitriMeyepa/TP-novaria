import { useState } from 'react'
import FiltreStatut from '../components/FiltreStatut.jsx'
import SignalementCard from '../components/SignalementCard.jsx'
import { signalements } from '../data/signalements.js'

function Signalements() {
  const [statutChoisi, setStatutChoisi] = useState('Tous')

  const signalementsAffiches =
    statutChoisi === 'Tous'
      ? signalements
      : signalements.filter((s) => s.statut === statutChoisi)

  return (
    <>
      <header className="entete-page">
        <p className="sur-titre">Suivi municipal</p>
        <h1>Signalements</h1>
        <p>Consultez et filtrez les incidents déclarés dans votre commune.</p>
      </header>
      <FiltreStatut statutChoisi={statutChoisi} onChoisir={setStatutChoisi} />
      <p className="resume" role="status">
        {signalementsAffiches.length} signalement(s) affiché(s)
      </p>
      <div className="liste">
        {signalementsAffiches.map((signalement) => (
          <SignalementCard key={signalement.id} signalement={signalement} />
        ))}
      </div>
    </>
  )
}

export default Signalements