import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

const COOLDOWN_SECONDS = 60
const LOGIN_API = import.meta.env.VITE_LOGIN_API

const Login = () => {

  const navigate = useNavigate()

  const [form, setForm] = useState({
    email: "",
    password: "",
    code: ""
  })

  const [error, setError] = useState("")
  const [cooldown, setCooldown] = useState(0)
  const [loading, setLoading] = useState(false)

  // cooldown timer
  useEffect(() => {
    if (cooldown <= 0) return

    const id = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)

    return () => clearInterval(id)

  }, [cooldown])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    if (cooldown > 0 || loading) return

    setError("")
    setLoading(true)

    try {

      const res = await axios.post(
        LOGIN_API,
        {
          email: form.email,
          password: form.password,
          code: form.code
        },
        { withCredentials: true }
      )

      console.log(res.data);
      
      

      navigate("/dashboard", { replace: true })

    } catch (err) {

      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Login failed. Please check credentials."

      setError(message)

      setCooldown(COOLDOWN_SECONDS)

    } finally {
      setLoading(false)
    }
  }

  const isDisabled = loading || cooldown > 0

  return (

    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#020617] via-[#020617] to-[#020617]">

      {/* Animated background blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/10 
      bg-white/5 backdrop-blur-xl shadow-[0_0_60px_rgba(59,130,246,0.15)] p-8">

        <div className="absolute inset-0 rounded-2xl border border-blue-500/20 pointer-events-none"></div>

        <h1 className="text-3xl font-bold text-white">Admin Login</h1>

        <p className="text-gray-400 text-sm mt-2 mb-6">
          Secure access to your dashboard
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="text-xs uppercase tracking-wide text-gray-400">
              Email
            </label>

            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="admin@example.com"
              className="w-full mt-2 px-4 py-2.5 rounded-xl bg-black/30 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-xs uppercase tracking-wide text-gray-400">
              Password
            </label>

            <input
              type="password"
              name="password"
              required
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full mt-2 px-4 py-2.5 rounded-xl bg-black/30 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>

          {/* Code */}
          <div>
            <label className="text-xs uppercase tracking-wide text-gray-400">
              Code
            </label>

            <input
              type="password"
              name="code"
              required
              value={form.code}
              onChange={handleChange}
              placeholder="••••••"
              className="w-full mt-2 px-4 py-2.5 rounded-xl bg-black/30 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>

          {/* Error */}
          {error && (
            <div className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
              {error}
            </div>
          )}

          {/* Cooldown */}
          {cooldown > 0 && (
            <div className="text-yellow-400 text-sm bg-yellow-500/10 border border-yellow-500/20 rounded-lg px-3 py-2">
              Too many attempts. Try again in {cooldown}s.
            </div>
          )}

          {/* Button */}
          <button
            disabled={isDisabled}
            className={`w-full py-3 rounded-xl font-semibold transition-all
            ${
              isDisabled
                ? "bg-gray-700 cursor-not-allowed"
                : "bg-gradient-to-r from-blue-600 to-cyan-500 hover:shadow-[0_0_20px_rgba(56,189,248,0.6)] hover:scale-[1.03] active:scale-95"
            }`}
          >

            <span className="flex items-center justify-center gap-2">

              {loading && (
                <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin"></div>
              )}

              {loading ? "Signing in..." : "Login"}

            </span>

          </button>

        </form>

      </div>

    </div>
  )
}

export default Login