import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const points = [
"Database row locking for concurrent transaction safety",
"Strict server-side validation on all endpoints",
"Race condition prevention with atomic operations",
"Protected API endpoints with token authentication",
"No client-side balance manipulation possible",
"CSRF protection on all state-changing requests"];


const Security = () =>
<section id="security" className="nova-section">
    <div className="nova-container">
      <div className="max-w-4xl mx-auto">
        <motion.h2
        className="font-display text-3xl md:text-5xl font-bold text-center mb-4"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}>
        
          Engineered with{" "}
          <span className="nova-gradient-text">Transactional Integrity</span>
        </motion.h2>
        <motion.p
        className="text-center text-muted-foreground font-body max-w-xl mx-auto mb-14"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.15 }}>
        
          Security isn't a feature — it's the foundation of every operation.
        </motion.p>

        <div className="nova-glass nova-glow-border rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {points.map((point, i) =>
          <motion.div
            key={i}
            className="flex items-start gap-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}>
            
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="font-body text-sm text-muted-foreground">{point}</span>
              </motion.div>
          )}
          </div>
        </div>
      </div>
    </div>
  </section>;


export default Security;