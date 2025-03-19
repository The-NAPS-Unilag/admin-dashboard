// Admin Login page
"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Eye, EyeOff } from "lucide-react"
import { NavMain } from "../nav-main"

const Login = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    matricOrEmail: "",
    password: "",
  })
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { id, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // authentication logic
    console.log("Login attempt with:", formData)

    // navigate to dashboard
    navigate("/dashboard")
  }

  return (
    <div className="min-h-screen bg-[#fafafb]">
      <NavMain/>

      <main className="container mx-auto px-4 flex flex-col items-center justify-center mt-16 max-w-md">
        <div className="w-full space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-[#2a2a2a]">Welcome back!</h1>
            <p className="text-[#47484b] max-w-sm mx-auto">
              Sign in to access resources and connect with your Psychology community
            </p>
          </div>

          <form className="space-y-6 mt-8" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label htmlFor="matricOrEmail" className="block text-sm font-medium text-[#47484b]">
                Matric Number / Email Address
              </label>
              <input
                id="matricOrEmail"
                type="text"
                value={formData.matricOrEmail}
                onChange={handleChange}
                placeholder="Enter your Matric Number or Email Address"
                className="w-full px-3 py-2 border border-[#cacdd5] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2561ed]/50"
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-[#47484b]">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="********"
                  className="w-full px-3 py-2 border border-[#cacdd5] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2561ed]/50"
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a2a4aa]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <div className="flex justify-end">
                <Link to="/forgot-password" className="text-sm text-[#797b80] hover:text-[#2561ed]">
                  Forgot Password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#c0c0c0] text-white rounded-md hover:bg-[#b0b0b0] transition-colors"
            >
              Login
            </button>
          </form>

          <div className="text-center text-sm text-[#797b80]">
            Don't have an Account?{" "}
            <Link to="/signup" className="text-[#2561ed] hover:underline">
              Sign Up
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Login


