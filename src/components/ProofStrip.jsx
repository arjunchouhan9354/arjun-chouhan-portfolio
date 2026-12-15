import { motion } from 'framer-motion';
import { PROOF_METRICS } from '../data/portfolioData';

export default function ProofStrip() {
  return (
    <section aria-label="Engineering highlights" className="proof-strip">
      <div className="container">
        <ul className="proof-grid">
          {PROOF_METRICS.map((item, idx) => (
            <motion.li
              key={item.label}
              className="proof-card"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
            >
              <p className="proof-value">{item.value}</p>
              <h2 className="proof-label">{item.label}</h2>
              <p className="proof-detail">{item.detail}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
