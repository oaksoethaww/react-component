import {
  HashRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom'

import PageCard from './components/PageCard'
import './App.css'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/greetings" replace />}
        />

        <Route
          path="/greetings"
          element={<PageCard pageName="Greetings Page" />}
        />

        <Route
          path="/profiles"
          element={<PageCard pageName="Profiles Page" />}
        />

        <Route
          path="/my-hobbies"
          element={<PageCard pageName="My Hobbies Page" />}
        />
      </Routes>
    </HashRouter>
  )
}

export default App