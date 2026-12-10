import { useState } from 'react'
import { Routes, Route, useNavigate } from 'react-router'
import Layout from './components/Layout.jsx'
import RouteProtegee from './components/RouteProtegee.jsx'
import Connexion from './pages/Connexion.jsx'
import TableauDeBord from './pages/TableauDeBord.jsx'
import Signalements from './pages/Signalements.jsx'
import SignalementDetail from './pages/SignalementDetail.jsx'
import NonTrouvee from './pages/NonTrouvee.jsx'

function App() {
  const [agent, setAgent] = useState('')
  const navigate = useNavigate()

  function seConnecter(nom) {
    setAgent(nom)
    navigate('/')
  }

  function seDeconnecter() {
    setAgent('')
    navigate('/connexion')
  }

  return (
    <Routes>
      <Route path="/connexion" element={<Connexion onConnexion={seConnecter} />} />
      <Route element={<RouteProtegee connecte={agent !== ''} />}>
        <Route element={<Layout agent={agent} onDeconnexion={seDeconnecter} />}>
          <Route index element={<TableauDeBord />} />
          <Route path="signalements" element={<Signalements />} />
          <Route path="signalements/:id" element={<SignalementDetail />} />
        </Route>
      </Route>
      <Route path="*" element={<NonTrouvee />} />
    </Routes>
  )
}

export default App