import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ProtectedRoutes from './providers/ProtectedRoutes'
import Login from './screens/Login'
import Registe from './screens/Register'

function App() {
  
  return (
    <>
     <Router>
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route element={<ProtectedRoutes />}>
          <Route path="/dashboard" element={<h1>Dashboard</h1>} />
        </Route>
        <Route path="/login" element={<Login showLogin={true} />} />
        <Route path='/sign-up' element={<Registe showRegister={false} />} />
      </Routes>
     </Router>
    </>
  )
}

export default App
