import { CalendarClock } from 'lucide-react';

export default function DownloadButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      <div className="relative group cursor-default">
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200" />
        <div className="relative px-12 py-5 bg-black ring-1 ring-white/10 rounded-lg leading-none flex items-center">
          <span className="text-3xl md:text-5xl font-black tracking-[0.2em] bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-white animate-pulse">
            COMING SOON
          </span>
        </div>
      </div>
    </div>
  );
}
