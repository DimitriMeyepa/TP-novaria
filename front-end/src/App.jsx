import { Routes, Route } from 'react-router'
import Layout from './components/Layout.jsx'
import RouteProtegee from './components/RouteProtegee.jsx'
import Connexion from './pages/Connexion.jsx'
import TableauDeBord from './pages/TableauDeBord.jsx'
import Signalements from './pages/Signalements.jsx'
import SignalementDetail from './pages/SignalementDetail.jsx'
import NouveauSignalement from './pages/NouveauSignalement.jsx'
import Statistiques from './pages/Statistiques.jsx'
import NonTrouvee from './pages/NonTrouvee.jsx'

function App() {
  return (
    <Routes>
      <Route path="/connexion" element={<Connexion />} />
      <Route element={<RouteProtegee />}>
        <Route element={<Layout />}>
          <Route index element={<TableauDeBord />} />
          <Route path="signalements" element={<Signalements />} />
          <Route path="signalements/nouveau" element={<NouveauSignalement />} />
          <Route path="signalements/:id" element={<SignalementDetail />} />
          <Route path="statistiques" element={<Statistiques />} />
        </Route>
      </Route>
      <Route path="*" element={<NonTrouvee />} />
    </Routes>
  )
}

export default App