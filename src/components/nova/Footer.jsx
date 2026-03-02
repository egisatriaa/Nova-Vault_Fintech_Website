const Footer = () =>
<footer className="border-t border-border/30 py-12 px-6">
    <div className="nova-container flex flex-col md:flex-row items-center justify-between gap-4">
      <span className="font-display text-xl font-bold nova-gradient-text">NovaVault</span>
      <p className="font-body text-sm text-muted-foreground">
        © {new Date().getFullYear()} NovaVault. Engineered with transactional integrity.
      </p>
    </div>
  </footer>;


export default Footer;