import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HandMetal, BookOpen, Camera, Sparkles } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-[calc(100vh-5rem)] bg-beige-100 flex flex-col items-center justify-center px-6 py-20 text-center relative overflow-hidden">
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-5xl relative z-10"
      >
        <div className="inline-flex items-center gap-2 bg-accent-green/10 text-accent-green px-4 py-2 rounded-full font-black text-xs uppercase tracking-widest mb-12 border border-accent-green/20">
          <HandMetal size={16} />
          <span>Master ASL with AI</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black text-dark-text mb-8 tracking-tighter leading-tight">
          Learn to sign <br />
          <span className="text-accent-green italic">naturally.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-dark-muted mb-16 max-w-2xl mx-auto leading-relaxed">
          Interactive Sign Language learning. Our AI listens to your hands and provides real-time feedback directly in your browser.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-24 max-w-5xl mx-auto">
          <motion.div 
            whileHover={{ y: -8 }}
            className="bg-white p-10 rounded-[40px] border-4 border-beige-300 shadow-xl text-left hover:border-accent-green transition-all h-full flex flex-col"
          >
            <div className="text-5xl mb-8">🇺🇸</div>
            <h3 className="text-4xl font-black text-dark-text mb-4">ASL Mastery</h3>
            <p className="text-dark-muted font-bold text-lg mb-10 flex-1">Standard American Sign Language. Learn A-Z, Numbers 1-25, and common words.</p>
            <Link to="/webcam" className="w-full py-4 bg-dark-card text-white text-center font-black rounded-2xl hover:bg-black transition-colors shadow-lg">
              PRACTICE ASL
            </Link>
          </motion.div>

          <motion.div 
            whileHover={{ y: -8 }}
            className="bg-white p-10 rounded-[40px] border-4 border-beige-300 shadow-xl text-left hover:border-orange-500 transition-all h-full flex flex-col"
          >
            <div className="text-5xl mb-8">🇮🇳</div>
            <h3 className="text-4xl font-black text-dark-text mb-4">Marathi Signs</h3>
            <p className="text-dark-muted font-bold text-lg mb-10 flex-1">Regional signs for Maharashtra. Native alphabets and culturally relevant expressions.</p>
            <Link to="/dictionary" className="w-full py-4 bg-white border-4 border-orange-500 text-orange-500 text-center font-black rounded-2xl hover:bg-orange-500 hover:text-white transition-all shadow-lg">
              EXPLORE MARATHI
            </Link>
          </motion.div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {[
            { icon: <Camera />, title: "AI Tracking", desc: "Real-time hand gesture recognition using your webcam." },
            { icon: <BookOpen />, title: "Visual Dictionary", desc: "Complete A-Z library with animated visualization." },
            { icon: <HandMetal />, title: "Interactive", desc: "Get instant feedback on your hand shapes and motions." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="bg-beige-200 p-8 rounded-[32px] border border-beige-300"
            >
              <div className="text-accent-green mb-6">{feature.icon}</div>
              <h3 className="text-xl font-black text-dark-text mb-3">{feature.title}</h3>
              <p className="text-dark-muted leading-relaxed text-sm font-medium">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
