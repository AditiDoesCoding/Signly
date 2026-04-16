import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HandMetal, BookOpen, Camera, Sparkles, ArrowRight, Brain, Target, ChevronDown } from 'lucide-react';

export default function HomePage() {
  const journeySteps = [
    {
      step: '01',
      title: 'Learn ASL Alphabet',
      description: 'Start with finger spelling in camera practice so users can copy each letter and move step by step.',
      actionLabel: 'Start Alphabet Practice',
      actionTo: '/webcam?mode=alphabet'
    },
    {
      step: '02',
      title: 'Learn ASL Numbers',
      description: 'Move into ASL numbers once the alphabet feels comfortable and keep the same guided camera flow.',
      actionLabel: 'Practice Numbers',
      actionTo: '/webcam?mode=numbers'
    },
    {
      step: '03',
      title: 'Build Vocabulary',
      description: 'Use the dictionary for basic ASL words and Marathi letters because those sections are best learned visually right now.',
      actionLabel: 'Open Dictionary',
      actionTo: '/dictionary?category=words'
    }
  ];

  const quickRoutes = [
    {
      title: 'I want to learn & practice ASL alphabet',
      description: 'Go straight to the camera-led alphabet journey.',
      to: '/webcam?mode=alphabet',
      icon: <Camera size={20} />,
      cta: 'Start Here'
    },
    {
      title: 'I want to explore ASL basic words',
      description: 'Jump into the dictionary words section for visual learning.',
      to: '/dictionary?category=words',
      icon: <BookOpen size={20} />,
      cta: 'Go to Dictionary'
    },
    {
      title: 'I want explore Marathi alphabets',
      description: 'Use the Marathi dictionary section since camera detection is not available there yet.',
      to: '/dictionary?category=marathi-alphabet',
      icon: <Target size={20} />,
      cta: 'Learn Marathi'
    }
  ];

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-beige-100 flex flex-col items-center justify-center px-6 py-20 text-center relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: [0, 4, 0] }}
        transition={{
          opacity: { duration: 0.4, ease: 'easeOut' },
          y: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
        }}
        className="fixed bottom-6 right-6 z-20 pointer-events-none"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-dark-card text-white px-4 py-2 shadow-lg border border-white/10">
          <span className="text-xs font-black uppercase tracking-wider">Scroll down</span>
          <ChevronDown size={14} />
        </div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-5xl relative z-10"
      >
        <div className="inline-flex items-center gap-2 bg-accent-green/10 text-accent-green px-4 py-2 rounded-full font-black text-xs uppercase tracking-widest mb-12 border border-accent-green/20">
          <HandMetal size={16} />
          <span>Learn Sign Language Step By Step</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black text-dark-text mb-8 tracking-tighter leading-tight">
          Learn to sign <br />
          <span className="text-accent-green italic">naturally.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-dark-muted mb-16 max-w-2xl mx-auto leading-relaxed">
          Start with ASL alphabet and numbers, then build confidence with visual dictionary practice for basic words and Marathi letters.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-24 max-w-5xl mx-auto">
          <motion.div 
            whileHover={{ y: -8 }}
            className="bg-white p-10 rounded-[40px] border-4 border-beige-300 shadow-xl text-left hover:border-accent-green transition-all h-full flex flex-col"
          >
            <h3 className="text-4xl font-black text-dark-text mb-4">ASL Journey</h3>
            <p className="text-dark-muted font-bold text-lg mb-10 flex-1">Follow the main learning path: ASL alphabet first, then numbers, then basic words in the dictionary.</p>
            <Link to="/webcam?mode=alphabet" className="w-full py-4 bg-dark-card text-white text-center font-black rounded-2xl hover:bg-black transition-colors shadow-lg">
              START ASL JOURNEY
            </Link>
          </motion.div>

          <motion.div 
            whileHover={{ y: -8 }}
            className="bg-white p-10 rounded-[40px] border-4 border-beige-300 shadow-xl text-left hover:border-accent-green transition-all h-full flex flex-col"
          >
            <h3 className="text-4xl font-black text-dark-text mb-4">Marathi Letters</h3>
            <p className="text-dark-muted font-bold text-lg mb-10 flex-1">Marathi alphabet learning stays visual for now, so users are guided straight into the dictionary section.</p>
            <Link to="/dictionary?category=marathi-alphabet" className="w-full py-4 bg-dark-card text-white text-center font-black rounded-2xl hover:bg-black transition-colors shadow-lg">
              OPEN MARATHI DICTIONARY
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 max-w-6xl mx-auto">
          {quickRoutes.map((route) => (
            <motion.div
              key={route.title}
              whileHover={{ y: -6 }}
              className="bg-white p-8 rounded-[32px] border-4 border-beige-300 shadow-xl text-left flex flex-col"
            >
              <div className="w-12 h-12 rounded-2xl bg-beige-200 text-accent-green flex items-center justify-center mb-5">
                {route.icon}
              </div>
              <h3 className="text-2xl font-black text-dark-text mb-3">{route.title}</h3>
              <p className="text-dark-muted font-bold text-sm leading-relaxed mb-6 flex-1">{route.description}</p>
              <Link
                to={route.to}
                className="inline-flex items-center justify-between gap-3 px-5 py-4 rounded-2xl bg-dark-card text-white font-black text-xs uppercase tracking-widest hover:bg-black transition-colors"
              >
                <span>{route.cta}</span>
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="w-full max-w-6xl mx-auto mb-24">
          <div className="flex items-center justify-center gap-2 mb-6 text-accent-green">
            <Sparkles size={18} />
            <span className="font-black uppercase tracking-[0.3em] text-xs">Learning ASL Journey</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {journeySteps.map((step) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-8 rounded-[32px] border-4 border-beige-300 shadow-xl"
              >
                <p className="text-[10px] font-black tracking-[0.3em] text-accent-green uppercase mb-4">{step.step}</p>
                <h3 className="text-2xl font-black text-dark-text mb-3">{step.title}</h3>
                <p className="text-dark-muted text-sm font-bold leading-relaxed mb-6">{step.description}</p>
                <Link
                  to={step.actionTo}
                  className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-accent-green hover:underline"
                >
                  {step.actionLabel}
                  <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {[
            { icon: <Camera />, title: "AI Tracking", desc: "Real-time hand gesture recognition for the main ASL alphabet and numbers journey." },
            { icon: <BookOpen />, title: "Visual Dictionary", desc: "Use dictionary mode for basic ASL words and Marathi letters when camera support is limited." },
            { icon: <Brain />, title: "Guided Progress", desc: "The homepage now points learners toward the right section instead of making them guess where to start." }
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
