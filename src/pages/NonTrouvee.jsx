import { Link } from 'react-router'

function NonTrouvee() {
  return (
    <main className="page-erreur">
      <section className="encadre">
        <span className="code-erreur">ERREUR 404</span>
        <h1>Page introuvable</h1>
        <p>Cette adresse ne correspond à aucune page de l’application.</p>
        <Link to="/">Retour à l’accueil</Link>
      </section>
    </main>
  )
}

export default NonTrouvee