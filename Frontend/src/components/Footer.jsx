const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "var(--ide-sidebar)",
        borderTop: "1px solid var(--ide-border)",
        fontFamily: "'JetBrains Mono', monospace",
      }}
      className="text-[#6c7086] text-xs px-4 py-2 flex items-center justify-between select-none"
    >
      <div className="flex items-center gap-3">
        <span className="text-indigo-400">⬡</span>
        <span>&copy; {currentYear} NeuroCode</span>
        <span className="hidden sm:inline opacity-50">|</span>
        <span className="hidden sm:inline">Gaurav Singh</span>
      </div>
      <div className="flex items-center gap-4 text-[0.68rem] opacity-70">
        <span>AI-Powered IDE</span>
        <span className="text-[#a6e3a1]">● Ready</span>
      </div>
    </footer>
  );
};

export default Footer;
