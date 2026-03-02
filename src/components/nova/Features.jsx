import { motion } from "framer-motion";
import { Lock, ArrowRightLeft, Wallet, BarChart3 } from "lucide-react";

const features = [
{ icon: Lock, title: "Secure Authentication", desc: "Multi-layered auth with Sanctum token management, CSRF protection, and session validation." },
{ icon: ArrowRightLeft, title: "Atomic Transfers", desc: "Database-level transaction guarantees preventing partial transfers and race conditions." },
{ icon: Wallet, title: "Real Payment Integration", desc: "Production-ready payment gateway integration with Midtrans Sandbox for top-up flows." },
{ icon: BarChart3, title: "Real-Time Dashboard", desc: "Live balance tracking, transaction history, and account analytics at a glance." }];


const Features = () =>
<section id="features" className="nova-section">
    <div className="nova-container">
      <motion.h2
      className="font-display text-3xl md:text-5xl font-bold text-center mb-4"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}>
      
        Core <span className="nova-gradient-text">Features</span>
      </motion.h2>
      <motion.p
      className="text-center text-muted-foreground font-body max-w-xl mx-auto mb-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.15 }}>
      
        Every component designed for financial-grade reliability.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((f, i) =>
      <motion.div
        key={f.title}
        className="nova-glass nova-glow-border rounded-xl p-8 flex gap-5 group"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.1 }}>
        
            <div className="flex-shrink-0 w-14 h-14 rounded-xl nova-gradient flex items-center justify-center">
              <f.icon className="w-7 h-7 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold mb-2">{f.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          </motion.div>
      )}
      </div>
    </div>
  </section>;


export default Features;