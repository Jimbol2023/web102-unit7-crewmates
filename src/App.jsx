import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import CreateCrewmate from './pages/CreateCrewmate.jsx'
import CrewmateGallery from './pages/CrewmateGallery.jsx'
import CrewmateDetail from './pages/CrewmateDetail.jsx'
import EditCrewmate from './pages/EditCrewmate.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateCrewmate />} />
          <Route path="/crewmates" element={<CrewmateGallery />} />
          <Route path="/crewmates/:id" element={<CrewmateDetail />} />
          <Route path="/crewmates/:id/edit" element={<EditCrewmate />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
