import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Sparkles, Info, HandMetal } from 'lucide-react';

export default function SignCard({ sign }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div 
      layout
      whileHover={{ y: -5, scale: 1.02 }}
      onClick={() => setIsExpanded(!isExpanded)}
      className="group relative bg-white rounded-[32px] p-5 border-4 border-beige-300 cursor-pointer hover:border-accent-green hover:shadow-xl transition-all overflow-hidden"
    >
      <div className="aspect-square relative rounded-[24px] overflow-hidden bg-dark-card mb-5 flex items-center justify-center p-4 border-4 border-beige-100 shadow-inner group-hover:bg-black transition-colors">
        {/* Video Display */}
        {sign.video ? (
          <video 
            src={`/videos/${sign.video}`} 
            controls 
            width="300"
            className="w-full h-full object-contain relative z-10"
          />
        ) : null}
        {/* Image Display (fallback if no video) */}
{!sign.video && !imgError && sign.src ? (
  <motion.img 
    src={sign.src} 
    alt={`Sign for ${sign.word}`} 
    className="w-full h-full object-contain relative z-10"
    whileHover={{ scale: 1.1, rotate: [0, -2, 2, 0] }}
    transition={{ repeat: Infinity, duration: 2 }}
    onError={() => setImgError(true)}
  />
) : null}
        
        {/* Placeholder when no video or image */}
        {(!sign.video && (imgError || !sign.src)) && (
          <div className="flex flex-col items-center justify-center text-center p-4">
            <motion.div 
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="mb-4"
            >
              <div className="w-16 h-16 bg-beige-100/10 border-2 border-dashed border-white/20 rounded-full flex items-center justify-center">
                <HandMetal size={32} className="text-white/20" />
              </div>
            </motion.div>
            <span className="text-5xl font-black text-white/90 mb-1">{sign.word[0]}</span>
            <p className="text-[9px] text-white/40 font-bold uppercase tracking-widest">
              Animated Avatar<br />Coming Soon
            </p>
          </div>
        )}
      </div>
      
      <div className="space-y-3 relative z-10">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-2xl font-black text-dark-text tracking-tighter">{sign.word}</h3>
            <span className="text-[10px] font-bold uppercase tracking-widest text-dark-muted px-2 py-0.5 bg-beige-200 rounded-full">{sign.category.replace('-', ' ')}</span>
          </div>
          <button className="p-1.5 bg-beige-100 rounded-lg">
            <Info size={14} className="text-dark-muted" />
          </button>
        </div>

        <div className="space-y-2">
          <p className="text-[10px] text-accent-green font-black uppercase tracking-widest bg-accent-green/5 px-3 py-1 rounded-lg inline-block border border-accent-green/10">
            {sign.handShape}
          </p>
          <p className="text-dark-muted text-sm font-medium leading-snug line-clamp-2">
            {sign.description}
          </p>
        </div>
        
        <AnimatePresence>
          {isExpanded && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="pt-4 mt-4 border-t border-beige-200 space-y-3"
            >
              <div className="bg-beige-100 p-4 rounded-[20px] border border-beige-200 shadow-inner">
                <p className="text-[9px] text-dark-muted font-black mb-1 uppercase tracking-widest italic">Pro Tip</p>
                <p className="text-sm text-dark-text font-medium leading-relaxed">{sign.tip}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
