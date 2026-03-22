import { motion } from 'framer-motion';

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  legacy: string;
}

const events: TimelineEvent[] = [
  {
    year: '1911',
    title: 'Triangle Shirtwaist Fire',
    description:
      '146 garment workers—mostly young immigrant women—died in a factory fire in New York City. Locked exit doors and no fire escapes turned a workplace into a death trap. The tragedy exposed the lethal cost of treating workers as expendable.',
    legacy: 'This gave us: workplace safety laws, fire codes, and the moral foundation for organized labor.',
  },
  {
    year: '1935',
    title: 'The Wagner Act',
    description:
      'The National Labor Relations Act legally protected the right of workers to form unions and bargain collectively. For the first time, the United States recognized that the asymmetry between employer and employee was a structural problem that required a structural solution.',
    legacy: 'This gave us: the legal right to organize, protection from employer retaliation, and the NLRB.',
  },
  {
    year: '1938',
    title: 'Fair Labor Standards Act',
    description:
      'Established the 40-hour work week, banned child labor in most industries, and created the first federal minimum wage—25 cents an hour. These protections were won through decades of union organizing and strikes.',
    legacy: 'This gave us: the 8-hour day, the weekend, overtime pay, and the end of child labor.',
  },
  {
    year: '1970',
    title: 'OSHA Is Born',
    description:
      'The Occupational Safety and Health Act created the first comprehensive federal framework for workplace safety. Before OSHA, an estimated 14,000 workers died on the job every year. Unions had fought for this for over half a century.',
    legacy: 'This gave us: the right to a safe workplace—enforced by law, not by employer goodwill.',
  },
  {
    year: '1966–Present',
    title: 'Academic Unions Rise',
    description:
      'Faculty at public universities began organizing in the 1960s. Today, faculty unions protect academic freedom, secure research funding, ensure fair workloads, and defend tenure—the very conditions that make universities places of genuine inquiry rather than corporate training centers.',
    legacy: 'This gave us: the academic environment that makes mentorship, research, and intellectual freedom possible.',
  },
];

export default function History() {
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
            Section II
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold tracking-tight glow-text"
          >
            How We Got Here
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-slate-400 max-w-2xl leading-relaxed"
          >
            Every right you take for granted was fought for by someone who didn't have it.
            The history of labor is not <em>abstract</em>. It's the origin story of the workday,
            the weekend, and the expectation that your workplace won't kill you.
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-blue-500/20 to-transparent" />

          <div className="space-y-12">
            {events.map((event, index) => (
              <motion.div
                key={event.year}
                className="relative pl-12 md:pl-20"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
              >
                {/* Timeline dot */}
                <div className="absolute left-[10px] md:left-[26px] top-2 w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(96,165,250,0.5)] ring-4 ring-blue-500/10" />

                <div className="panel border-blue-500/10 space-y-4">
                  <div className="flex items-baseline gap-4 flex-wrap">
                    <span className="text-2xl md:text-3xl font-heading font-bold text-blue-400 tracking-tight">
                      {event.year}
                    </span>
                    <h3 className="text-xl font-heading font-semibold text-slate-200">
                      {event.title}
                    </h3>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{event.description}</p>
                  <p className="text-sm text-blue-300/80 border-t border-white/5 pt-3 font-heading font-medium">
                    {event.legacy}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
