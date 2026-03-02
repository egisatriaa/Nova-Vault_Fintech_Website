import { motion } from "framer-motion";
import { Shield, Database, CreditCard, Globe } from "lucide-react";

const cards = [
{ icon: Shield, title: "Secure Token Authentication", desc: "JWT-based stateless authentication with token rotation and refresh mechanisms." },
{ icon: Database, title: "Atomic Database Transactions", desc: "Row-level locking ensures data consistency across concurrent operations." },
{ icon: CreditCard, title: "Payment Gateway Integration", desc: "Midtrans Sandbox integration for seamless payment processing workflows." },
{ icon: Globe, title: "RESTful API Architecture", desc: "Structured endpoints with validation, rate limiting, and standardized responses." }];


const Infrastructure = () =>
<section id="architecture" className="nova-section" style={{ background: "hsl(var(--nova-depth))" }}>
    <div className="nova-container">
      <motion.h2
      className="font-display text-3xl md:text-5xl font-bold text-center mb-4"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}>
      
        Built with Modern{" "}
        <span className="nova-gradient-text">Financial Infrastructure</span>
      </motion.h2>
      <motion.p
      className="text-center text-muted-foreground font-body max-w-2xl mx-auto mb-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 }}>
      
        Every layer engineered for reliability, security, and performance.
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) =>
      <motion.div
        key={card.title}
        className="nova-glass nova-glow-border rounded-xl p-6 group"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.1, duration: 0.5 }}>
        
            <div className="w-12 h-12 rounded-lg nova-gradient flex items-center justify-center mb-5">
              <card.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="font-display text-lg font-semibold mb-2">{card.title}</h3>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">{card.desc}</p>
          </motion.div>
      )}
      </div>
    </div>
  </section>;


export default Infrastructure;