import { NavLink, Outlet } from 'react-router'

function Layout({ agent, onDeconnexion }) {
  return (
    <div className="application">
      <aside className="barre">
        <header className="entete">
          <h1>Novaria Signal</h1>
          <p>Tableau de bord des services municipaux</p>
        </header>
        <nav className="menu" aria-label="Navigation principale">
          <NavLink to="/" end>
            Tableau de bord
          </NavLink>
          <NavLink to="/signalements">Signalements</NavLink>
          <span className="menu-droite">
            <span>Agent : {agent}</span>
            <button type="button" className="secondaire" onClick={onDeconnexion}>
              Se déconnecter
            </button>
          </span>
        </nav>
      </aside>
      <main className="contenu">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout