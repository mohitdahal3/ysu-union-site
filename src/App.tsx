import { motion, useScroll, useSpring } from 'framer-motion';
import Hero from './components/Hero';
import WhatIsAUnion from './components/WhatIsAUnion';
import History from './components/History';
import Academia from './components/Academia';
import MyStory from './components/MyStory';
import WhyItMatters from './components/WhyItMatters';
import Footer from './components/Footer';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen text-slate-100 selection:bg-blue-500/30">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 to-blue-400 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Header */}
      <header className="fixed top-0 w-full px-6 py-4 flex justify-between items-center z-40 bg-[#050508]/80 backdrop-blur-md border-b border-white/[0.06]">
        <h1 className="text-base font-heading tracking-tight font-semibold text-slate-300">
          The Invisible Force
        </h1>
        <span className="text-xs font-heading text-slate-500">
          Mohit Dahal · YSU
        </span>
      </header>

      <main>
        <Hero />
        <WhatIsAUnion />
        <History />
        <Academia />
        <MyStory />
        <WhyItMatters />
        <Footer />
      </main>
    </div>
  );
}
