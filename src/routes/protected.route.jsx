import { useEffect, useState } from "react"
import { Navigate } from "react-router-dom"
import axios from "axios"

const VERIFY_API = import.meta.env.VITE_VERIFY_ADMIN

const ProtectedRoute = ({ children }) => {

  const [loading, setLoading] = useState(true)
  const [isAuth, setIsAuth] = useState(false)

  useEffect(() => {

    const verifyAdmin = async () => {
      try {

        await axios.get(VERIFY_API, {
          withCredentials: true
        })

        setIsAuth(true)

      } catch (error) {

       console.error("Admin verification failed:", error)

        setIsAuth(false)

      } finally {

        setLoading(false)

      }
    }

    verifyAdmin()

  }, [])

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white">
        Checking authentication...
      </div>
    )
  }

  if (!isAuth) {
    return <Navigate to="/" replace />
  }

  return children
}

export default ProtectedRoute