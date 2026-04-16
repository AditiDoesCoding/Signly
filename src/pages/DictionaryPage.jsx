import { motion, AnimatePresence } from 'framer-motion';
import SearchBar from '../components/SearchBar';
import SignCard from '../components/SignCard';
import { signs } from '../data/signs';
import { useDictionaryStore } from '../store/useDictionaryStore';
import { BookOpen } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export default function DictionaryPage() {
  const { searchQuery, setSearchQuery } = useDictionaryStore();
  const [selectedCategory, setSelectedCategory] = useState('alphabet');
  const [searchParams] = useSearchParams();

  const categories = useMemo(() => [
    { id: 'alphabet', label: 'ASL Alphabet' },
    { id: 'numbers', label: 'ASL Numbers' },
    { id: 'words', label: 'ASL Words' },
    { id: 'marathi-alphabet', label: 'Marathi ABC' },
  ], []);

  useEffect(() => {
    const requestedCategory = searchParams.get('category');

    if (requestedCategory && categories.some((category) => category.id === requestedCategory)) {
      setSelectedCategory(requestedCategory);
    }

    return () => {
      setSearchQuery('');
    };
  }, [categories, searchParams, setSearchQuery]);

  const getCategoryCount = (categoryId) => signs.filter(s => s.category === categoryId).length;

  const filteredSigns = signs.filter(s => {
    const matchesSearch = s.word.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = s.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-beige-100">
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        
        <div className="flex flex-col items-center mb-16 space-y-8 text-center">
          <div className="inline-flex items-center gap-2 bg-dark-card text-white px-4 py-2 rounded-full font-black text-[10px] uppercase tracking-widest border border-white/10 shadow-lg">
            <BookOpen size={14} className="text-accent-green" />
            <span>Interactive Visual Dictionary</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-dark-text tracking-tighter leading-tight">
            Master the <br />
            <span className="text-accent-green italic">{categories.find(c => c.id === selectedCategory)?.label.split(' ')[1]}s.</span>
          </h1>
          
          <div className="w-full max-w-2xl">
            <SearchBar />
          </div>

          <div className="flex flex-wrap gap-3 justify-center mt-4">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-3 rounded-2xl font-bold text-xs transition-all flex items-center gap-3 ${
                  selectedCategory === cat.id
                    ? 'bg-accent-green text-white shadow-lg scale-105'
                    : 'bg-white border-2 border-beige-300 text-dark-text hover:border-accent-green'
                }`}
              >
                {cat.label}
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                  selectedCategory === cat.id
                    ? 'bg-white/20 text-white'
                    : 'bg-beige-200 text-dark-muted'
                }`}>
                  {getCategoryCount(cat.id)}
                </span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div 
            key={selectedCategory}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {filteredSigns.map((sign) => (
              <SignCard key={sign.id || sign.word} sign={sign} />
            ))}
            
            {filteredSigns.length === 0 && (
              <div className="col-span-full flex flex-col items-center justify-center py-24 bg-beige-200 rounded-[40px] border-2 border-dashed border-beige-300">
                <p className="text-xl font-bold text-dark-muted">No {selectedCategory} found matching your search.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
