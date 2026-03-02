import { motion } from "framer-motion";

const steps = [
{ num: "01", title: "Register & Authenticate", desc: "Create an account with secure token-based authentication." },
{ num: "02", title: "Top Up via Payment Gateway", desc: "Fund your wallet through integrated Midtrans payment processing." },
{ num: "03", title: "Wallet Balance Updated", desc: "Balance reflects securely with atomic database transactions." },
{ num: "04", title: "Transfer with Guarantee", desc: "Send funds with row-level locking and rollback protection." }];


const HowItWorks = () =>
<section className="nova-section" style={{ background: "hsl(var(--nova-depth))" }}>
    <div className="nova-container">
      <motion.h2
      className="font-display text-3xl md:text-5xl font-bold text-center mb-16"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}>
      
        How It <span className="nova-gradient-text">Works</span>
      </motion.h2>

      <div className="relative max-w-3xl mx-auto">
        {/* Connector line */}
        <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-secondary/30 to-transparent hidden sm:block" />

        <div className="space-y-12">
          {steps.map((step, i) =>
        <motion.div
          key={step.num}
          className="flex gap-6 md:gap-8 items-start relative"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}>
          
              <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full nova-gradient flex items-center justify-center font-display font-bold text-primary-foreground text-lg relative z-10">
                {step.num}
              </div>
              <div className="pt-1 md:pt-3">
                <h3 className="font-display text-xl md:text-2xl font-semibold mb-1">{step.title}</h3>
                <p className="font-body text-sm text-muted-foreground">{step.desc}</p>
              </div>
            </motion.div>
        )}
        </div>
      </div>
    </div>
  </section>;


export default HowItWorks;