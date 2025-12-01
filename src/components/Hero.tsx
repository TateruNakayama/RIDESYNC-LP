'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import DownloadButtons from './DownloadButtons';

const SpeedEffect3D = dynamic(() => import('./SpeedEffect3D'), { ssr: false });

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-[#030014]">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <SpeedEffect3D />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-6 text-white drop-shadow-[0_0_30px_rgba(139,92,246,0.6)]">
            RIDESYNC
          </h1>
          <p className="text-xl md:text-3xl text-gray-300 mb-10 max-w-3xl mx-auto font-light leading-relaxed">
            ツーリングを、もっと自由に。<br />
            <span className="text-purple-400 font-bold">位置共有</span> × <span className="text-purple-400 font-bold">走行記録</span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex justify-center"
        >
          <DownloadButtons />
        </motion.div>
      </div>

    </section>
  )
}
