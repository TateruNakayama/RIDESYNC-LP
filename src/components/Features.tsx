'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Map, History, Users, Zap, Smartphone, Shield } from 'lucide-react';

const features = [
  {
    title: "リアルタイム位置共有",
    description: "仲間の位置をリアルタイムで地図上に表示。バックグラウンドでも正確に追跡します。",
    icon: Map,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20"
  },
  {
    title: "グループライド",
    description: "大人数のマスツーリングにも対応。インカムが届かない距離でも、仲間の場所が一目瞭然。",
    icon: Users,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20"
  },
  {
    title: "走行ログ",
    description: "走行ルート、距離、時間を自動記録。あなたの旅の思い出を確実に残します。",
    icon: History,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20"
  },
  {
    title: "バッテリー効率最適化",
    description: "長時間のツーリングでも安心。GPSの精度を維持しながら、バッテリー消費を最小限に抑える独自アルゴリズム。",
    icon: Zap,
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/20"
  },
  {
    title: "直感的なUI/UX",
    description: "グローブをしていても操作しやすい、シンプルで洗練されたインターフェース。走行中の視認性も抜群です。",
    icon: Smartphone,
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-500/20"
  }
];

export default function Features() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-32 relative bg-[#030014] overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-64 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-cyan-600/20 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-32"
        >
          <h2 className="text-4xl md:text-7xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-gray-500">
            FEATURES
          </h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            ライダーのために設計された、究極のツーリングサポート機能。
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Central Line (Desktop) */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-white/10 -translate-x-1/2 hidden md:block rounded-full">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-purple-500 via-cyan-500 to-purple-500 shadow-[0_0_20px_rgba(139,92,246,0.5)]"
            />
          </div>

          <div className="space-y-24 md:space-y-40">
            {features.map((feature, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`flex flex-col md:flex-row items-center gap-8 md:gap-20 ${isEven ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                >
                  {/* Text Side */}
                  <div className={`flex-1 text-center ${isEven ? "md:text-right" : "md:text-left"}`}>
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 text-lg leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  {/* Center Node (Desktop) */}
                  <div className="relative hidden md:flex items-center justify-center w-12 h-12 z-20">
                    <div className="w-4 h-4 bg-[#030014] border-2 border-purple-500 rounded-full z-10" />
                    <div className="absolute inset-0 bg-purple-500/30 rounded-full animate-ping" />
                  </div>

                  {/* Icon/Visual Side */}
                  <div className="flex-1 flex justify-center md:justify-center">
                    <div className={`relative w-48 h-48 md:w-64 md:h-64 rounded-full flex items-center justify-center ${feature.bg} border ${feature.border} backdrop-blur-xl group hover:scale-105 transition-transform duration-500`}>
                      <div className={`absolute inset-0 rounded-full ${feature.bg} blur-2xl opacity-20 group-hover:opacity-40 transition-opacity`} />
                      <feature.icon className={`w-20 h-20 md:w-24 md:h-24 ${feature.color} drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]`} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
