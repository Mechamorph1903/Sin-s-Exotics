import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from '../components/Nav/Nav'
import Cars from '../components/Cars/Cars'
import Home from '../components/Home/Home'
import Contact from '../components/Contact/Contact'
import CarDetails from '../components/Cars/CarPage'
import Rules from '../components/Rules/Rules'


function App() {

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/contact" element={<Contact />} />
        <Route path={`/cars/:slug`} element={<CarDetails />} />
        <Route path="/rules" element={<Rules />} />
      </Routes>
    </Router>
  )
}

export default App
