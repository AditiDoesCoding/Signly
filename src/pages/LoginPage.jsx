import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HandMetal } from 'lucide-react'

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = () => {
    setError('')
    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    if (isSignUp) {
      // Sign up — save to localStorage
      const existingUsers = JSON.parse(
        localStorage.getItem('signly-users') || '[]'
      )
      const userExists = existingUsers.find(u => u.email === email)
      if (userExists) {
        setError('Account already exists with this email')
        return
      }
      const newUser = { name, email, password, createdAt: Date.now() }
      existingUsers.push(newUser)
      localStorage.setItem('signly-users', JSON.stringify(existingUsers))
      localStorage.setItem('signly-current-user', JSON.stringify(newUser))
    } else {
      // Login — verify from localStorage
      const existingUsers = JSON.parse(
        localStorage.getItem('signly-users') || '[]'
      )
      const user = existingUsers.find(
        u => u.email === email && u.password === password
      )
      if (!user) {
        setError('Invalid email or password')
        return
      }
      localStorage.setItem('signly-current-user', JSON.stringify(user))
    }
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-[#F5F0E8] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-6 flex flex-col items-center">
          <Link to="/" className="flex flex-col items-center group">
            <div className="bg-accent-green p-2.5 rounded-2xl shadow-lg shadow-accent-green/20 mb-3 inline-block group-hover:scale-105 transition-transform">
              <HandMetal className="text-white" size={28} strokeWidth={3} />
            </div>
            <h1 className="text-4xl font-black text-dark-text tracking-tighter mb-1">
              Signly<span className="text-accent-green">.</span>
            </h1>
          </Link>
          <p className="text-dark-muted font-bold text-xs mt-1">
            Learn American Sign Language with AI
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-[32px] p-6 lg:p-8 border-4 border-beige-300 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-3 bg-accent-green"></div>
          
          {/* Tab toggle */}
          <div className="flex bg-beige-200 rounded-2xl p-1 mb-6 border border-beige-300 shadow-inner mt-2">
            <button
              onClick={() => { setIsSignUp(false); setError('') }}
              className={`flex-1 py-2 rounded-xl text-sm font-black transition-all ${
                !isSignUp 
                  ? 'bg-white text-dark-text shadow-md border-[3px] border-beige-300' 
                  : 'text-dark-muted hover:text-dark-text border-[3px] border-transparent'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => { setIsSignUp(true); setError('') }}
              className={`flex-1 py-2 rounded-xl text-sm font-black transition-all ${
                isSignUp 
                  ? 'bg-white text-dark-text shadow-md border-[3px] border-beige-300' 
                  : 'text-dark-muted hover:text-dark-text border-[3px] border-transparent'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Fields */}
          <div className="space-y-4">
            {isSignUp && (
              <div>
                <label className="text-[10px] font-black text-dark-muted tracking-[0.2em] uppercase mb-1.5 block">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-white border-[3px] border-beige-300 rounded-xl px-4 py-2.5 text-dark-text text-sm font-bold focus:outline-none focus:border-accent-green transition-all shadow-sm placeholder:text-gray-400"
                />
              </div>
            )}

            <div>
              <label className="text-[10px] font-black text-dark-muted tracking-[0.2em] uppercase mb-1.5 block">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-white border-[3px] border-beige-300 rounded-xl px-4 py-2.5 text-dark-text text-sm font-bold focus:outline-none focus:border-accent-green transition-all shadow-sm placeholder:text-gray-400"
              />
            </div>

            <div>
              <label className="text-[10px] font-black text-dark-muted tracking-[0.2em] uppercase mb-1.5 block">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                className="w-full bg-white border-[3px] border-beige-300 rounded-xl px-4 py-2.5 text-dark-text text-sm font-bold focus:outline-none focus:border-accent-green transition-all shadow-sm placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Error */}
          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-500 font-bold text-xs mt-3 text-center bg-red-50 py-2 rounded-xl border border-red-200"
            >
              {error}
            </motion.p>
          )}

          {/* Submit */}
          <button
            onClick={handleSubmit}
            className="w-full mt-5 py-3.5 bg-accent-green text-white font-black rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-accent-green/20 text-sm tracking-wide border-b-4 border-green-600"
          >
            {isSignUp ? 'CREATE ACCOUNT' : 'LOGIN'}
          </button>

          {/* Guest */}
          <button
            onClick={() => navigate('/')}
            className="w-full mt-3 py-2.5 text-dark-muted font-bold text-xs hover:text-dark-text hover:bg-beige-100 rounded-lg transition-colors"
          >
            Continue as guest →
          </button>
        </div>

        <p className="text-center text-dark-muted font-bold text-[10px] mt-4">
          Your data stays on your device. We never store it online.
        </p>
      </motion.div>
    </div>
  )
}
