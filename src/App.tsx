import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ProtectedRoutes from './providers/ProtectedRoutes'
import Login from './screens/Login'
import Registe from './screens/Register'
import ForgotPassword from './screens/forgot-password'
import Home from './screens/home'

function App() {
  
  return (
    <>
     <Router>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route element={<ProtectedRoutes />}>
          <Route path="/dashboard" element={<h1>Dashboard</h1>} />
        </Route>
        <Route path="/login" element={<Login showLogin={true} />} />
        <Route path='/sign-up' element={<Registe showRegister={false} />} />
        <Route path="/forgot-password" element={<ForgotPassword/>} />  
      </Routes>
     </Router>
    </>
  )
}

export default App
