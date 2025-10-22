import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars, Sparkles } from '@react-three/drei';
import { Lock, Unlock } from 'lucide-react';

export default function SecretUniverse() {
  const [secretWord, setSecretWord] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showError, setShowError] = useState(false);
  const correctWord = 'multiverse';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (secretWord.toLowerCase() === correctWord) {
      setIsUnlocked(true);
      setShowError(false);
    } else {
      setShowError(true);
      setTimeout(() => setShowError(false), 2000);
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-black overflow-hidden">
      <Canvas className="absolute inset-0 w-full h-screen">
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        {isUnlocked && <Sparkles count={100} scale={10} size={6} speed={0.4} />}
      </Canvas>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        <AnimatePresence mode="wait">
          {!isUnlocked ? (
            <motion.div
              key="locked"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center max-w-2xl"
            >
              <motion.div
                animate={{
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="mb-8 flex justify-center"
              >
                <Lock className="w-24 h-24 text-purple-400" />
              </motion.div>

              <h2 className="text-5xl md:text-7xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-6">
                Secret Universe
              </h2>

              <p className="text-xl md:text-2xl text-purple-200 mb-12 leading-relaxed">
                One final surprise awaits beyond the veil of reality.
                <br />
                Speak the word that binds all worlds together.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="relative">
                  <input
                    type="text"
                    value={secretWord}
                    onChange={(e) => setSecretWord(e.target.value)}
                    placeholder="Enter the secret word..."
                    className="w-full px-6 py-4 text-lg bg-purple-900/30 backdrop-blur-md border-2 border-purple-500/30 rounded-full text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 transition-all duration-300"
                  />
                  {showError && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="absolute -bottom-8 left-0 right-0 text-pink-400 text-sm"
                    >
                      Not quite... try again
                    </motion.p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  className="px-8 py-4 text-lg font-medium text-white bg-gradient-to-r from-purple-600 to-pink-600 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Unlock Portal
                </motion.button>
              </form>

              <motion.p
                className="mt-8 text-sm text-purple-300/70 italic"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Hint: It's the name of this journey...
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key="unlocked"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="text-center max-w-4xl"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1, rotate: 360 }}
                transition={{ duration: 0.8, type: 'spring' }}
                className="mb-8 flex justify-center"
              >
                <Unlock className="w-24 h-24 text-green-400" />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-7xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-purple-400 to-pink-400 mb-8"
              >
                You Found It!
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-gradient-to-br from-purple-900/40 to-pink-900/40 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border border-purple-500/20"
              >
                <p className="text-xl md:text-2xl text-purple-100 mb-8 leading-relaxed">
                  In every universe, across every timeline, through every possibility—
                  my heart always finds its way to you.
                </p>

                <div className="aspect-video bg-black/50 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/30">
                  <p className="text-purple-300 text-center px-4">
                    🎥 Replace this with your video surprise!
                    <br />
                    <span className="text-sm mt-2 block">
                      Add your video URL in SecretUniverse.tsx
                    </span>
                  </p>
                </div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="text-2xl md:text-3xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 italic"
                >
                  Happy Birthday, my love! 💫
                </motion.p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="mt-12 space-y-4"
              >
                <p className="text-purple-200 text-lg">
                  Thank you for traveling through these parallel universes with me.
                </p>
                <p className="text-pink-300 text-base italic">
                  Every version of me loves every version of you. ✨
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
