import { NavLink, Link } from 'react-router-dom';
import { HandMetal, BookOpen, Brain, Camera, LogOut, User } from 'lucide-react';
import useAuth from '../hooks/useAuth';

export default function Navbar() {
  const { getUser, logout } = useAuth()
  const user = getUser()

  const links = [
    { to: '/', label: 'Home', icon: <HandMetal size={18} /> },
    { to: '/dictionary', label: 'Dictionary', icon: <BookOpen size={18} /> },
    { to: '/quiz', label: 'Quiz', icon: <Brain size={18} /> },
    { to: '/webcam', label: 'Webcam', icon: <Camera size={18} /> },
  ];

  return (
    <nav className="sticky top-0 z-[100] w-full bg-white/80 backdrop-blur-md border-b border-beige-300 shadow-sm">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20 relative w-full">
          
          <div className="flex-shrink-0 z-10">
            <Link to="/" className="flex items-center gap-3">
              <div className="bg-accent-green p-2 rounded-xl shadow-lg shadow-accent-green/20">
                <HandMetal className="text-white" size={20} strokeWidth={3} />
              </div>
              <span className="text-2xl font-black tracking-tighter text-dark-text">
                Signly<span className="text-accent-green">.</span>
              </span>
            </Link>
          </div>

          {/* Centered Navigation */}
          <div className="hidden md:flex items-center justify-center absolute left-1/2 -translate-x-1/2 gap-2 w-max z-0">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => 
                  `flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest transition-all px-5 py-2.5 rounded-2xl ${
                    isActive 
                      ? 'text-white bg-dark-card shadow-lg' 
                      : 'text-dark-muted hover:text-dark-text hover:bg-beige-200'
                  }`
                }
              >
                {link.icon}
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Right-aligned Auth */}
          <div className="hidden md:flex items-center flex-shrink-0 z-10">
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3 bg-beige-200 border border-beige-300 pl-2 pr-4 py-1.5 rounded-2xl">
                  <div className="w-8 h-8 rounded-xl bg-accent-green flex items-center justify-center text-white font-black text-xs">
                    {(user.name || user.email)[0].toUpperCase()}
                  </div>
                  <span className="text-xs font-bold text-dark-text">
                    {user.name || user.email.split('@')[0]}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="p-2.5 rounded-xl border border-beige-300 text-dark-muted hover:text-red-500 hover:border-red-300 hover:bg-red-50 transition-all"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-accent-green text-white text-xs font-bold tracking-widest uppercase hover:bg-green-400 transition-all shadow-lg shadow-accent-green/20"
              >
                <User size={14} />
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
