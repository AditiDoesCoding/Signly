import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { signs } from '../data/signs';
import useMediaPipe from '../hooks/useMediaPipe';
import { useGestureClassifier } from '../hooks/useGestureClassifier';
import { CheckCircle2, Trophy, Flame, HandMetal } from 'lucide-react';

export default function WebcamPage() {
  const [practiceMode, setPracticeMode] = useState('alphabet')
  const [letterIndex, setLetterIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [isMatch, setIsMatch] = useState(false)
  const [cameraReady, setCameraReady] = useState(false)
  const [detectedLetter, setDetectedLetter] = useState(null)
  const [confidence, setConfidence] = useState(0)
  const [topCandidates, setTopCandidates] = useState([])

  const practiceModeRef = useRef(practiceMode)
  const currentLetterRef = useRef('A')
  const matchLockRef = useRef(false)

  useEffect(() => { practiceModeRef.current = practiceMode }, [practiceMode])

  const alphabetSigns = signs.filter(s => s.category === 'alphabet')
  const numberSigns = signs.filter(s => s.category === 'numbers')
  const wordSigns = signs.filter(s => s.category === 'words')
  const marathiSigns = signs.filter(s => s.category === 'marathi')
  const marathiAlphabetSigns = signs.filter(s => s.category === 'marathi-alphabet')
  
  const practiceSigns = 
    practiceMode === 'alphabet' ? alphabetSigns : 
    practiceMode === 'numbers' ? numberSigns : 
    practiceMode === 'words' ? wordSigns : 
    practiceMode === 'marathi-alphabet' ? marathiAlphabetSigns :
    marathiSigns
  
  const currentSign = practiceSigns[letterIndex]
  const currentLetter = practiceSigns[letterIndex]?.word ?? 'A'

  useEffect(() => {
    currentLetterRef.current = currentLetter
  }, [currentLetter])

  const { classify, getTopCandidates } = useGestureClassifier()

  const { videoRef, canvasRef, isLoading, error } = useMediaPipe({
    enabled: true,
    onResult: (landmarks) => {
      if (!landmarks) {
        setDetectedLetter(null)
        setConfidence(0)
        setIsMatch(false)
        setTopCandidates([])
        return
      }

      setTopCandidates(getTopCandidates(landmarks))
      const result = classify(landmarks)
      const safeLetter = result?.letter ?? null
      const safeConf = isNaN(result?.confidence) ? 0 : result.confidence

      setDetectedLetter(safeLetter)
      setConfidence(Math.round(safeConf * 100))

      const matched = safeLetter &&
        safeLetter.toUpperCase() === currentLetterRef.current?.toUpperCase() &&
        safeConf >= 0.55

      setIsMatch(!!matched)

      if (matched && !matchLockRef.current) {
        matchLockRef.current = true
        setScore(prev => prev + 1)
        setStreak(prev => prev + 1)
        setTimeout(() => {
          matchLockRef.current = false
          handleNext()
        }, 1500)
      }
    },
    onReady: () => setCameraReady(true)
  })

  const handleNext = () => {
    const maxIndex = practiceSigns.length
    setLetterIndex(i => (i + 1) % maxIndex)
  }

  const handlePrev = () => {
    const maxIndex = practiceSigns.length
    setLetterIndex(i => (i - 1 + maxIndex) % maxIndex)
  }

  useEffect(() => {
    return () => {
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(t => t.stop())
        videoRef.current.srcObject = null
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-beige-100 text-dark-text">
      
      {/* HEADER */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-beige-300">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'alphabet', label: '🔤 A-Z' },
              { id: 'numbers', label: '🔢 1-25' },
              { id: 'words', label: '🗣️ Words' },
              { id: 'marathi-alphabet', label: '🇮🇳 Marathi ABC' },
              { id: 'marathi', label: '🍛 Marathi Words' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => { setPracticeMode(cat.id); setLetterIndex(0); }}
                className={`px-4 py-2 rounded-xl text-[10px] font-black tracking-widest uppercase transition-all ${
                  practiceMode === cat.id
                    ? 'bg-accent-green text-white shadow-lg'
                    : 'bg-white border-2 border-beige-300 text-dark-muted hover:text-dark-text hover:border-accent-green'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex gap-4">
            <div className="flex items-center gap-2 bg-white border border-beige-300 rounded-2xl px-4 py-2 shadow-sm">
              <Trophy size={16} className="text-yellow-500" />
              <span className="text-sm font-black tracking-widest">{score}</span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-beige-300 rounded-2xl px-4 py-2 shadow-sm">
              <Flame size={16} className="text-orange-500" />
              <span className="text-sm font-black tracking-widest">{streak}</span>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 lg:p-10">
        
        {/* LEFT PANEL */}
        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-[40px] border-4 border-beige-300 p-10 flex flex-col items-center justify-center relative overflow-hidden shadow-xl">
            <span className="text-[10px] font-black tracking-[0.3em] text-dark-muted uppercase mb-8">
              PRACTICE THIS SIGN
            </span>

            <AnimatePresence mode="wait">
              <motion.div 
                key={currentLetter}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="w-full flex flex-col items-center"
              >
                <h2 className="text-8xl font-black text-dark-text mb-8 tracking-tighter">
                  {currentLetter}
                </h2>

                <div className="relative w-[320px] h-[320px] bg-beige-100 rounded-[48px] p-8 mb-8 border-4 border-beige-200 shadow-inner flex items-center justify-center group">
                  <img
                    src={currentSign?.src}
                    alt={currentLetter}
                    className="w-full h-full object-contain relative z-10"
                    onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                  />
                  
                  {/* Animated Placeholder */}
                  <div className="hidden absolute inset-0 items-center justify-center flex-col p-8 text-center bg-white/50 backdrop-blur-sm rounded-[48px]">
                    <motion.div 
                      animate={{ 
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ repeat: Infinity, duration: 4 }}
                      className="mb-6"
                    >
                      <div className="w-20 h-20 bg-accent-green/10 border-2 border-dashed border-accent-green/30 rounded-full flex items-center justify-center">
                        <HandMetal size={40} className="text-accent-green/40" />
                      </div>
                    </motion.div>
                    <p className="text-[10px] font-black text-dark-muted uppercase tracking-widest leading-relaxed">
                      Animated Avatar<br />Coming Soon
                    </p>
                  </div>
                </div>

                <div className="text-center space-y-4 max-w-sm">
                  <p className="text-accent-green text-[10px] font-black tracking-widest uppercase bg-accent-green/5 px-4 py-2 rounded-full inline-block border border-accent-green/10">
                    {currentSign?.handShape}
                  </p>
                  <p className="text-dark-muted text-sm font-medium leading-relaxed">
                    {currentSign?.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex gap-4 mt-10 w-full max-w-sm">
              <button 
                onClick={handlePrev}
                className="flex-1 py-4 rounded-2xl bg-white border-2 border-beige-300 text-[10px] font-black tracking-widest hover:border-accent-green transition-all"
              >
                PREVIOUS
              </button>
              <button 
                onClick={handleNext}
                className="flex-[2] py-4 rounded-2xl bg-dark-card text-white text-[10px] font-black tracking-widest hover:bg-black transition-all shadow-lg"
              >
                NEXT SIGN →
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex flex-col gap-6">
          <div className="relative rounded-[40px] overflow-hidden bg-black border-4 border-beige-300 shadow-xl aspect-square group">
            {isLoading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-beige-100 z-30">
                <div className="w-12 h-12 border-4 border-accent-green border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-[10px] font-black text-dark-muted tracking-widest">LOADING AI...</p>
              </div>
            )}
            
            <video
              ref={videoRef}
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
              style={{ transform: 'scaleX(-1)' }}
            />
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full z-10 pointer-events-none"
              style={{ transform: 'scaleX(-1)' }}
            />

            <AnimatePresence>
              {isMatch && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-20 flex items-center justify-center bg-accent-green/10 backdrop-blur-sm"
                >
                  <div className="bg-white p-8 rounded-full shadow-2xl">
                    <CheckCircle2 size={80} className="text-accent-green" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="absolute bottom-6 left-6 right-6 z-20">
              <div className="bg-white/90 backdrop-blur-md border border-beige-300 rounded-3xl p-6 flex items-center gap-6 shadow-xl">
                <div className="w-20 h-20 bg-beige-100 rounded-2xl flex items-center justify-center border border-beige-200">
                  <span className="text-5xl font-black text-dark-text">{detectedLetter || "—"}</span>
                </div>
                <div className="flex-1 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-dark-muted uppercase tracking-widest">AI Confidence</span>
                    <span className="text-sm font-black text-dark-text">{isNaN(confidence) ? 0 : confidence}%</span>
                  </div>
                  <div className="h-2 bg-beige-200 rounded-full overflow-hidden">
                    <motion.div 
                      animate={{ width: `${isNaN(confidence) ? 0 : confidence}%` }}
                      className={`h-full ${confidence >= 60 ? 'bg-accent-green' : 'bg-orange-500'}`}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-4 border-beige-300 rounded-[32px] p-6 shadow-sm">
            <p className="text-[10px] font-black text-dark-muted uppercase tracking-widest mb-4">Neural Candidates</p>
            <div className="flex flex-wrap gap-2">
              {topCandidates.length > 0 ? topCandidates.map((c, i) => (
                <span key={i} className="px-3 py-1.5 bg-beige-100 border border-beige-200 rounded-lg text-[10px] font-bold text-dark-muted uppercase">
                  {c}
                </span>
              )) : (
                <p className="text-xs text-dark-muted font-bold italic">Detecting gestures...</p>
              )}
            </div>
          </div>
        </div>

      </main>
    </div>
  )
}
