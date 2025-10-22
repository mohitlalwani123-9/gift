import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';

interface Universe4Props {
  onNext: () => void;
}

export default function Universe4({ onNext }: Universe4Props) {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  const loveLetter = `My Dearest,

I write to you from a future where every sunrise reminds me of your smile, and every sunset whispers your name.

Looking back across the years we've shared, I see a tapestry woven with moments of pure magic—each thread a memory, each color an emotion we've painted together.

You've been my anchor in storms and my wings in calm. In your eyes, I've found home. In your laughter, I've discovered joy. In your love, I've become the best version of myself.

The universe conspired to bring us together, and I'm grateful every single day for that cosmic intervention. Through infinite timelines and parallel worlds, my soul would always find its way to yours.

Thank you for being my reality, my dream, and everything in between.

Forever and always,
Your Love`;

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= loveLetter.length) {
        setDisplayedText(loveLetter.slice(0, currentIndex));
        currentIndex++;
      } else {
        setIsComplete(true);
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-black overflow-hidden">
      <Canvas className="absolute inset-0 w-full h-screen">
        <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={0.3} />
      </Canvas>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-7xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-4">
            Universe IV
          </h2>
          <p className="text-xl md:text-2xl text-purple-200">
            The Final Reality
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="w-full max-w-3xl bg-gradient-to-br from-purple-900/30 to-pink-900/30 backdrop-blur-md rounded-2xl p-8 md:p-12 shadow-2xl border border-purple-500/20"
        >
          <div className="space-y-6">
            <div className="text-purple-200 text-base md:text-lg leading-relaxed font-serif whitespace-pre-wrap">
              {displayedText}
              {!isComplete && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="inline-block w-1 h-6 bg-purple-400 ml-1"
                />
              )}
            </div>
          </div>
        </motion.div>

        {isComplete && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12 text-center"
          >
            <p className="text-xl md:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-8 font-serif italic">
              No matter the universe, it's always you.
            </p>

            <motion.button
              className="px-8 py-4 text-lg font-medium text-white bg-gradient-to-r from-purple-600 to-pink-600 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300"
              onClick={onNext}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Unlock Final Portal →
            </motion.button>
          </motion.div>
        )}

        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-purple-400 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
