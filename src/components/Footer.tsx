import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="pb-16 pt-12">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          className="border-t border-white/10 pt-12 text-center space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-slate-500 text-sm font-heading italic">
            "You don't notice gravity until you think about what holds everything in place."
          </p>

          <div className="space-y-2">
            <p className="text-slate-300 font-heading font-semibold text-lg">Mohit Dahal</p>
            <p className="text-slate-500 text-sm font-heading">
              Mathematics & Physics • Youngstown State University
            </p>
            <p className="text-slate-600 text-xs font-heading">
              YSU-OEA Scholarship Application • 2026
            </p>
          </div>

          <div className="pt-4">
            <a
              href="https://mohitdahal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-400/60 hover:text-blue-400 transition-colors font-heading"
            >
              mohitdahal.com
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
