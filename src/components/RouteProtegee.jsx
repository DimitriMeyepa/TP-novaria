import { Navigate, Outlet } from 'react-router'

function RouteProtegee({ connecte }) {
  if (!connecte) {
    return <Navigate to="/connexion" replace />
  }
  return <Outlet />
}

export default RouteProtegee