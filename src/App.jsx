import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import Login from './components/Login'
import { Cookie } from 'lucide-react'
import ProtectedRoute from './routes/protected.route'
import Project from './components/Project'




const App = () => (


  <BrowserRouter>

    <Routes>
      <Route path="/" element={<Login/>} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route path='/project' element={<ProtectedRoute>
        <Project />
      </ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>

  </BrowserRouter>
)

export default App
