import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#030014] text-white overflow-x-hidden selection:bg-purple-500 selection:text-white">
      <Hero />
      <Features />
      <Footer />
    </main>
  );
}
