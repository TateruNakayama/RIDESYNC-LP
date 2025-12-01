'use client';

import DownloadButtons from './DownloadButtons';

export default function Footer() {
  return (
    <footer className="bg-[#030014] py-20 border-t border-white/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
          Ready to Ride?
        </h2>
        <p className="text-gray-400 mb-12 max-w-xl mx-auto">
          今すぐRIDESYNCをダウンロードして、新しいツーリング体験を始めましょう。
        </p>

        <div className="flex justify-center mb-16">
          <DownloadButtons />
        </div>

        <div className="text-center text-gray-600 text-sm border-t border-white/5 pt-8">
          <p>© 2025 TateruNakayama. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
