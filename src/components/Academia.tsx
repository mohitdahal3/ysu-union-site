import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, FlaskConical, Scale } from 'lucide-react';

const protections = [
  {
    icon: BookOpen,
    title: 'Academic Freedom',
    description:
      'Faculty unions protect professors\' right to teach and research without political interference. A professor who challenges conventional thinking can do so because tenure—secured through collective bargaining—shields them from retaliation.',
  },
  {
    icon: FlaskConical,
    title: 'Research & Mentorship',
    description:
      'When faculty workloads are negotiated fairly, professors have time to mentor undergraduates. When job security exists, a physicist can take the risk of bringing a sophomore into a research lab. Without these protections, mentorship becomes a luxury that the system cannot afford.',
  },
  {
    icon: GraduationCap,
    title: 'Student Access',
    description:
      'Tutoring centers, small class sizes, engaged teaching—these aren\'t guaranteed by institutional goodwill. They exist because faculty contracts specify workload limits, and because universities must invest in teaching quality when it\'s written into a binding agreement.',
  },
  {
    icon: Scale,
    title: 'Fair Compensation',
    description:
      'When professors can support themselves with dignity, they don\'t need to take second jobs or cut corners on preparation. Fair pay isn\'t just about the professors—it directly determines the quality of education students receive.',
  },
];

export default function Academia() {
  return (
    <section className="section-padding">
      <div className="max-w-4xl mx-auto px-6 space-y-16">
        {/* Header */}
        <div className="space-y-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="text-sm tracking-[0.25em] uppercase text-blue-400/70 font-heading font-medium"
          >
            Section III
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold tracking-tight glow-text"
          >
            Unions in Academia
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-slate-400 max-w-2xl leading-relaxed"
          >
            The labor movement didn't stop at factory gates. In universities, unions protect
            something uniquely fragile: the conditions under which knowledge is created,
            questioned, and shared.
          </motion.p>
        </div>

        {/* Bridge text */}
        <div className="space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="text-slate-300 leading-relaxed max-w-3xl"
          >
            There's a physics metaphor that fits here: think of a university as a system in equilibrium.
            Research happens. Students learn. Professors teach and mentor. It looks stable, even
            inevitable. But equilibrium doesn't maintain itself. It requires <em>forces</em> acting
            in balance. Remove one force, faculty protections, and the equilibrium collapses.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-300 leading-relaxed max-w-3xl"
          >
            At Youngstown State University, the faculty union is YSU-OEA. It is the force that
            holds this equilibrium in place. Here's what it actually protects:
          </motion.p>
        </div>

        {/* Protection cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {protections.map((item, index) => (
            <motion.div
              key={item.title}
              className="panel border-blue-500/10 space-y-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-slate-200">{item.title}</h3>
              </div>
              <p className="text-slate-400 leading-relaxed text-[15px]">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Connecting statement */}
        <motion.div
          className="panel border-blue-400/20 bg-blue-950/20 text-center py-10 px-8"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xl md:text-2xl text-blue-100 font-heading font-medium leading-relaxed max-w-2xl mx-auto">
            "Every opportunity I've had at YSU exists downstream of
            collective bargaining. I just didn't know it yet."
          </p>
        </motion.div>
      </div>
    </section>
  );
  
}
