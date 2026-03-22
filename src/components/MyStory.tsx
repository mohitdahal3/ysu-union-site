import { motion } from 'framer-motion';

export default function MyStory() {
  return (
    <section className="section-padding relative">
      {/* Warm ambient glow — visual shift to signal personal/intimate tone */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-amber-500/[0.03] blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-orange-500/[0.02] blur-[120px]" />
      </div>

      <div className="max-w-3xl mx-auto px-6 space-y-16 relative z-10">
        {/* Header */}
        <div className="space-y-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="text-sm tracking-[0.25em] uppercase text-amber-400/70 font-heading font-medium"
          >
            Section IV
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold tracking-tight glow-warm"
          >
            From Pokhara <br className="hidden md:block" />to Youngstown
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-amber-300/60"
          >
            A personal story.
          </motion.p>
        </div>

        {/* The story — in Mohit's voice */}
        <div className="space-y-12">
          {/* Part 1: Nepal */}
          <div className="space-y-5">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="text-slate-300 leading-[1.85] text-[17px]"
            >
              I grew up in Pokhara, Nepal, in a family that had no connection to the labor movement.
              Not because they opposed it, it simply wasn't part of our world. My father worked. My
              mother worked. The concept of "organized labor" had no translation in our daily life.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-slate-300 leading-[1.85] text-[17px]"
            >
              What I did grow up with was curiosity. I wanted to understand how things worked. Not
              metaphorically, but literally. Why is an electron not just a small ball? Why does "now" change with the observer?
              I taught myself physics by asking questions and chasing them until
              I hit something I couldn't figure out alone. Then I knew I needed a teacher, a
              university, a place where people dedicated their lives to understanding.
            </motion.p>
          </div>

          {/* Part 2: Arriving */}
          <div className="space-y-5">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="text-xl font-heading font-semibold text-amber-300/80"
            >
              Arriving
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-slate-300 leading-[1.85] text-[17px]"
            >
              I came to Youngstown State University on an F-1 student visa. A Nepali kid who
              wanted to study mathematics and physics on the other side of the planet. Everything
              was unfamiliar. The campus, the food, the Ohio winters, the way people talked about
              "credits" and "office hours." I was an outsider in every sense of the word, learning
              a new system by immersion.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-slate-300 leading-[1.85] text-[17px]"
            >
              What I didn't know, what I couldn't have known, was that I had walked into an
              academic environment built on a foundation I'd never heard of. I enrolled in courses
              taught by professors whose jobs were protected by a union. I visited office hours
              made possible by negotiated workload limits. I was already living inside a structure
              of collective bargaining. I just didn't know the words for it yet.
            </motion.p>
          </div>

          {/* Part 3: Dr. Crescimanno */}
          <div className="space-y-5">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="text-xl font-heading font-semibold text-amber-300/80"
            >
              The World I Work In
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-slate-300 leading-[1.85] text-[17px]"
            >
              I also work as a peer tutor at YSU's Mathematics Achievement Center, the MAC.
              I teach Calculus I through III, Differential Equations, and Linear Algebra. I also
              produce mathematical animations using Python and Manim, trying to make abstract
              concepts visual and intuitive for other students.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-slate-300 leading-[1.85] text-[17px]"
            >
              The MAC exists within a union-protected academic environment. The faculty who
              oversee it, the courses whose students it supports, the institutional commitment
              to mathematical education that funds it, all of these are downstream of collective
              bargaining agreements. I work in a building whose existence traces back to a
              negotiating table.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
