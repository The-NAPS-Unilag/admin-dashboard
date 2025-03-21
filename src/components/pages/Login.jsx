"use client"
import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import { NavMain } from "../nav-main"

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [activeState, setActiveState] = useState("default") 
  const [emailError, setEmailError] = useState("")

  const handleEmailChange = (e) => {
    setEmail(e.target.value)
    setEmailError("")
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Simple validation for demo purposes
    if (!email.includes("@")) {
      setEmailError("Please enter a valid email address")
      setActiveState("error")
      return
    }

    // you would handle authentication here
    console.log("Login attempt with:", { email, password })
  }

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
     
        <NavMain/>

      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h1 className="text-[#444444] text-2xl font-semibold mb-2">Welcome back!</h1>
            <p className="text-[#5b5c60] text-sm">
              Sign in to access resources and connect with your Psychology community.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-[#444444] text-sm">
                Email Address
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={handleEmailChange}
                  placeholder="name@example.com"
                  className={`w-full px-3 py-2.5 border ${
                    emailError ? "border-[#ca001a]" : "border-[#cacdd5]"
                  } rounded-md bg-white text-[#444444] text-sm focus:outline-none focus:border-[#2561ed]`}
                  onFocus={() => setActiveState("active")}
                  onBlur={() => !emailError && setActiveState("default")}
                />
                {emailError && <p className="text-[#ca001a] text-xs mt-1">{emailError}</p>}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="password" className="text-[#444444] text-sm">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2.5 border border-[#cacdd5] rounded-md bg-white text-[#444444] text-sm focus:outline-none focus:border-[#2561ed] pr-10"
                  onFocus={() => setActiveState("active")}
                  onBlur={() => !emailError && setActiveState("default")}
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#797b80]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <a href="#" className="text-[#2561ed] text-xs">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className={`w-full py-2.5 rounded-md text-sm font-medium ${
                activeState === "active" ? "bg-[#2561ed] text-white" : "bg-[#c0c0c0] text-white"
              }`}
            >
              Login
            </button>

            <div className="text-center text-xs text-[#5b5c60]">
              Don't have an account?{" "}
              <a href="#" className="text-[#2561ed]">
                Sign Up
              </a>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}

export default Login

