import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, User, Shield, Briefcase, HeartHandshake } from 'lucide-react';

export default function WhatIsAUnion() {
  const [isUnionized, setIsUnionized] = useState(false);

  return (
    <section className="section-padding">
      <div className="max-w-4xl mx-auto px-6 space-y-16">
        {/* Section header */}
        <div className="space-y-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="text-sm tracking-[0.25em] uppercase text-blue-400/70 font-heading font-medium"
          >
            Section I
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold tracking-tight glow-text"
          >
            What Is a Union?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-slate-400 max-w-2xl leading-relaxed"
          >
            Before I can explain what unions mean to me, I have to explain what they <em>are</em>. And
            the best way I know to explain anything is through the language I think in.
          </motion.p>
        </div>

        {/* The Analogy */}
        <div className="space-y-6">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-heading font-semibold text-blue-300"
          >
            The Set Theory of Solidarity
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-300 leading-relaxed max-w-3xl"
          >
            In mathematics, the union of two sets <code className="text-blue-300 bg-blue-500/10 px-1.5 py-0.5 rounded text-sm font-heading">A ∪ B</code> contains
            every element from both. But here's what makes it powerful: the union isn't just a bigger
            collection. It creates <em>emergent properties</em>. Things that neither set had by themselves.
            A single worker can ask for a raise. But a union can negotiate a pay scale. A single
            professor can request tenure review. But a faculty union can protect academic freedom
            as an institutional principle.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-300 leading-relaxed max-w-3xl"
          >
            This isn't metaphor, it's <strong>Game Theory</strong>. Consider the classic asymmetry: one worker
            negotiating against an institution is a game with radically unequal power. The
            institution can replace the individual. The individual cannot replace the institution.
            But when workers bargain collectively, the game transforms. Replacement becomes
            prohibitively costly. The equilibrium shifts. The math changes, and with it, the outcome.
          </motion.p>
        </div>

        {/* Interactive Demo — preserved and enhanced */}
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-full max-w-3xl mx-auto relative h-[380px] flex items-center justify-center panel">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(96,165,250,0.08),transparent_60%)]" />

            <div className="relative w-full h-full flex items-center justify-center gap-6 md:gap-8">
              <AnimatePresence mode="wait">
                {!isUnionized ? (
                  <motion.div key="separate" className="flex items-center gap-4 md:gap-8">
                    {/* SET A */}
                    <motion.div
                      layoutId="worker-a"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.8 }}
                      className="z-10 w-48 h-48 md:w-56 md:h-56 rounded-full border border-slate-600 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center gap-3"
                    >
                      <User className="w-7 h-7 text-slate-400" />
                      <h4 className="font-heading text-xs font-bold tracking-widest text-slate-300 uppercase">
                        Individual A
                      </h4>
                      <ul className="text-[11px] text-slate-400 space-y-1.5 font-heading">
                        <li>• Request a break</li>
                        <li>• Ask for a raise</li>
                        <li>• Hope for fairness</li>
                      </ul>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                      className="text-slate-500 font-heading text-xl"
                    >
                      <Plus className="w-6 h-6" />
                    </motion.div>

                    {/* SET B */}
                    <motion.div
                      layoutId="worker-b"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.8, delay: 0.1 }}
                      className="z-10 w-48 h-48 md:w-56 md:h-56 rounded-full border border-slate-600 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center gap-3"
                    >
                      <User className="w-7 h-7 text-slate-400" />
                      <h4 className="font-heading text-xs font-bold tracking-widest text-slate-300 uppercase">
                        Individual B
                      </h4>
                      <ul className="text-[11px] text-slate-400 space-y-1.5 font-heading">
                        <li>• Suggest better tools</li>
                        <li>• Report unsafe conditions</li>
                        <li>• Hope to be heard</li>
                      </ul>
                    </motion.div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="union"
                    layoutId="union-set"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', bounce: 0.3, duration: 0.8 }}
                    className="z-20 w-80 h-80 md:w-[22rem] md:h-[22rem] rounded-full border-2 border-blue-500/50 bg-blue-600/10 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center gap-5 shadow-[0_0_60px_rgba(96,165,250,0.15)]"
                  >
                    <div className="flex gap-3 text-blue-400">
                      <Shield className="w-7 h-7" />
                      <Briefcase className="w-7 h-7" />
                      <HeartHandshake className="w-7 h-7" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-heading text-base md:text-lg font-bold tracking-widest text-blue-300">
                        A ∪ B — The Union
                      </h4>
                      <p className="text-xs text-blue-400/70 font-heading">Emergent Collective Power</p>
                    </div>
                    <ul className="text-sm text-blue-100 space-y-2.5 font-heading border-t border-blue-500/20 pt-4 w-full">
                      <motion.li initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                        ✓ Negotiate binding contracts
                      </motion.li>
                      <motion.li initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
                        ✓ Enforce safety standards
                      </motion.li>
                      <motion.li initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                        ✓ Protect every member equally
                      </motion.li>
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => setIsUnionized(!isUnionized)}
              className="px-8 py-3 rounded-full font-heading font-semibold tracking-wider text-sm transition-all duration-300 border-2 border-blue-500/60 hover:bg-blue-500 hover:text-white text-blue-400 hover:shadow-[0_0_30px_rgba(96,165,250,0.3)]"
            >
              {isUnionized ? '← SEPARATE INDIVIDUALS' : 'COMPUTE UNION (A ∪ B) →'}
            </button>
          </div>
        </motion.div>

        {/* Deeper analysis */}
        <div className="space-y-6">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-heading font-semibold text-blue-300"
          >
            Why Individual Bargaining Fails
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-300 leading-relaxed max-w-3xl"
          >
            Think of it as a force diagram. A single worker exerts force <code className="text-blue-300 bg-blue-500/10 px-1.5 py-0.5 rounded text-sm font-heading">F</code> against
            an employer who can exert force <code className="text-blue-300 bg-blue-500/10 px-1.5 py-0.5 rounded text-sm font-heading">F × n</code>, where <em>n</em> is the number
            of workers they could replace you with. The individual is always at a disadvantage. Not because
            they lack value, but because the power structure is asymmetric by design. Collective bargaining
            doesn't just add forces; it fundamentally changes the equation. When <em>all n workers</em> act
            as one, the employer's replacement advantage collapses. The equilibrium shifts.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-300 leading-relaxed max-w-3xl"
          >
            This is why unions negotiate what individuals cannot: healthcare, retirement, workplace
            safety, protection from arbitrary dismissal. These aren't gifts but they're the natural
            consequence of symmetrized bargaining power. The math is simple and the impact is profound.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
