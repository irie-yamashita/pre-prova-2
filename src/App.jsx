//import NomInventat, { saludar } from './components/ProvaExport'
import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Contact from "./pages/Contact"
import Navbar from "./components/Navbar"
import Error from "./pages/Error"
import RouteChecker from "./components/RouterChecker"
import Formulari from "./pages/Formulari"


function App() {

  return (
    <>
    <RouteChecker />
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contacte" element={<Contact />} />
      <Route path="/error" element={<Error />} />
      <Route path="/formulari" element={<Formulari />} />
    </Routes>
    </>
  )
}

export default App
