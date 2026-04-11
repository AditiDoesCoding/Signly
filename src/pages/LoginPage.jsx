import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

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
    <div className="min-h-screen bg-[#0A0F1E] flex items-center 
                    justify-center px-4">
      
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 
                      bg-green-500/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-black text-white tracking-tighter mb-2">
            Signly<span className="text-green-500">.</span>
          </h1>
          <p className="text-gray-400 text-sm">
            Learn American Sign Language with AI
          </p>
        </div>

        {/* Card */}
        <div className="bg-[#111827] rounded-3xl p-8 border 
                        border-gray-800 shadow-2xl">
          
          {/* Tab toggle */}
          <div className="flex bg-[#0A0F1E] rounded-2xl p-1 mb-8">
            <button
              onClick={() => { setIsSignUp(false); setError('') }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold 
                         transition-all ${
                !isSignUp 
                  ? 'bg-green-500 text-white shadow-lg' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => { setIsSignUp(true); setError('') }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold 
                         transition-all ${
                isSignUp 
                  ? 'bg-green-500 text-white shadow-lg' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Fields */}
          <div className="space-y-4">
            {isSignUp && (
              <div>
                <label className="text-xs font-bold text-gray-400 
                                  tracking-widest mb-2 block">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-[#0A0F1E] border border-gray-700 
                             rounded-xl px-4 py-3 text-white text-sm 
                             focus:outline-none focus:border-green-500 
                             transition-colors placeholder-gray-600"
                />
              </div>
            )}

            <div>
              <label className="text-xs font-bold text-gray-400 
                                tracking-widest mb-2 block">
                EMAIL
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-[#0A0F1E] border border-gray-700 
                           rounded-xl px-4 py-3 text-white text-sm 
                           focus:outline-none focus:border-green-500 
                           transition-colors placeholder-gray-600"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 
                                tracking-widest mb-2 block">
                PASSWORD
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                className="w-full bg-[#0A0F1E] border border-gray-700 
                           rounded-xl px-4 py-3 text-white text-sm 
                           focus:outline-none focus:border-green-500 
                           transition-colors placeholder-gray-600"
              />
            </div>
          </div>

          {/* Error */}
          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-400 text-sm mt-4 text-center"
            >
              {error}
            </motion.p>
          )}

          {/* Submit */}
          <button
            onClick={handleSubmit}
            className="w-full mt-6 py-4 bg-green-500 hover:bg-green-400 
                       text-white font-black rounded-2xl transition-all 
                       hover:scale-[1.02] active:scale-[0.98] shadow-lg 
                       shadow-green-500/25 text-sm tracking-wide"
          >
            {isSignUp ? 'CREATE ACCOUNT' : 'LOGIN'}
          </button>

          {/* Guest */}
          <button
            onClick={() => navigate('/')}
            className="w-full mt-3 py-3 text-gray-500 text-sm 
                       hover:text-gray-300 transition-colors"
          >
            Continue as guest →
          </button>
        </div>

        <p className="text-center text-gray-600 text-xs mt-6">
          Your data stays on your device. We never store it online.
        </p>
      </motion.div>
    </div>
  )
}
