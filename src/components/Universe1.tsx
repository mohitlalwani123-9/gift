import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';

interface Universe1Props {
  onNext: () => void;
}

export default function Universe1({ onNext }: Universe1Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const opacity1 = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);
  const opacity3 = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);
  const opacity4 = useTransform(scrollYProgress, [0.6, 0.8], [0, 1]);

  const [aiMessage, setAiMessage] = useState(
    "In a universe painted with stardust and whispered wishes, two souls found each other across the cosmic void. It wasn't by chance—it was written in the constellations before time began."
  );

  return (
    <div ref={containerRef} className="relative w-full min-h-[400vh] bg-black">
      <Canvas className="fixed inset-0 w-full h-screen">
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={0.5} />
      </Canvas>

      <div className="fixed inset-0 flex items-center justify-center pointer-events-none">
        <div className="max-w-4xl px-8 space-y-screen">
          <motion.div style={{ opacity: opacity1 }} className="text-center">
            <h2 className="text-5xl md:text-7xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 mb-8">
              Universe I
            </h2>
            <p className="text-2xl md:text-3xl text-purple-200 leading-relaxed">
              The First Encounter
            </p>
          </motion.div>

          <motion.div style={{ opacity: opacity2 }} className="text-center">
            <p className="text-xl md:text-2xl text-purple-100 leading-relaxed italic">
              {aiMessage}
            </p>
          </motion.div>

          <motion.div style={{ opacity: opacity3 }} className="text-center">
            <p className="text-lg md:text-xl text-pink-200 leading-relaxed">
              From the first glance, reality shifted. The air sparkled with possibility.
              Every word exchanged was a thread weaving our fates together, tighter and brighter.
            </p>
          </motion.div>

          <motion.div style={{ opacity: opacity4 }} className="text-center">
            <p className="text-lg md:text-xl text-blue-200 leading-relaxed mb-8">
              And in that moment, across infinite parallel worlds, every version of me fell for every version of you.
            </p>
            <motion.button
              className="pointer-events-auto px-8 py-4 text-lg font-medium text-white bg-gradient-to-r from-pink-600 to-purple-600 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300"
              onClick={onNext}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Journey Deeper →
            </motion.button>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-purple-300 text-sm pointer-events-none">
        Scroll to explore
      </div>
    </div>
  );
}
