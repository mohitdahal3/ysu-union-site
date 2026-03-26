import { motion } from 'framer-motion';

export default function WhyItMatters() {
  return (
    <section className="section-padding">
      <div className="max-w-3xl mx-auto px-6 space-y-16">
        {/* Header */}
        <div className="space-y-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="text-sm tracking-[0.25em] uppercase text-blue-400/70 font-heading font-medium"
          >
            Section V
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold tracking-tight glow-text"
          >
            Why It Matters
          </motion.h2>
        </div>

        {/* The argument */}
        <div className="space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="text-slate-300 leading-[1.85] text-[17px]"
          >
            {/* In physics, there is a concept called entropy. Left alone, systems do not maintain their order.
            They drift toward disorder. A hot room cools. A structured system decays. Order requires energy
            to sustain it. The rights won through decades of organizing are no different. They do not 
            persist because they were written down somewhere. They persist because people continue to show
            up, continue to push, continue to apply the energy that keeps the system from collapsing
            back into chaos. A union is that energy. */}

            In physics, there is a concept called entropy. Left alone, systems do not maintain their order.
            They drift toward disorder. A hot room cools. A structured system decays. Order is something that must
            be continuously sustained by energy flowing in just the right way through a system. The rights won through decades of organizing
            are no different. They do not persist because they were written down somewhere. They persist because
            people continue to show up, continue to push, continue to participate, maintaining the flow that keeps
            the system from collapsing back into chaos. A union is that flow.

          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-300 leading-[1.85] text-[17px]"
          >
            I want to be a researcher. I want to teach. I want to spend my life asking
            questions about the fundamental structure of reality. Quantum systems, condensed
            matter, the mathematics that holds the physical world together. And I now understand
            that my ability to do that work doesn't just depend on my talent or my effort. It
            depends on whether the institutions I work in protect the conditions for genuine
            inquiry. Unions are how those conditions are protected.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-slate-300 leading-[1.85] text-[17px]"
          >
            Someday, if I'm fortunate, I will be a professor mentoring a student the way
            Dr. Crescimanno mentors me. And when I do, I want that student to have the same
            thing I had: a mentor with the freedom to focus on genuine teaching and research,
            in an environment where job security doesn't depend on staying quiet or commercially
            relevant. I want the invisible force to still be there. Not because I'll build it
            alone, but because the people who came before me built it together, and the people
            after me will keep it standing.
          </motion.p>
        </div>

        {/* Closing statement */}
        <motion.div
          className="panel border-blue-400/20 bg-blue-950/15 text-center py-12 px-8"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xl md:text-2xl text-blue-100 font-heading font-medium leading-relaxed max-w-xl mx-auto">
            The invisible force isn't invisible because it's weak. It's invisible because
            it's <em>working</em>.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
