import { useEffect } from "react";
import { Link } from "react-router-dom";
import SharedLinks from "./SharedLinks";

const navLinks = [
  { to: "/htmlcssjs",   text: "HTML, CSS, JS", ext: "html",   color: "#89b4fa" },
  { to: "/python",      text: "Python",         ext: "py",     color: "#a6e3a1" },
  { to: "/javascript",  text: "JavaScript",     ext: "js",     color: "#f9e2af" },
  { to: "/c",           text: "C",              ext: "c",      color: "#f38ba8" },
  { to: "/cpp",         text: "C++",            ext: "cpp",    color: "#89b4fa" },
  { to: "/java",        text: "Java",           ext: "java",   color: "#fab387" },
  { to: "/csharp",      text: "C#",             ext: "cs",     color: "#94e2d5" },
  { to: "/rust",        text: "Rust",           ext: "rs",     color: "#f9e2af" },
  { to: "/go",          text: "Go",             ext: "go",     color: "#a6e3a1" },
  { to: "/verilog",     text: "Verilog",        ext: "v",      color: "#6c7086" },
  { to: "/sql",         text: "SQL",            ext: "sql",    color: "#cba6f7" },
  { to: "/mongodb",     text: "MongoDB",        ext: "js",     color: "#94e2d5" },
  { to: "/swift",       text: "Swift",          ext: "swift",  color: "#f38ba8" },
  { to: "/ruby",        text: "Ruby",           ext: "rb",     color: "#f38ba8" },
  { to: "/typescript",  text: "TypeScript",     ext: "ts",     color: "#89b4fa" },
  { to: "/dart",        text: "Dart",           ext: "dart",   color: "#89dceb" },
  { to: "/kotlin",      text: "Kotlin",         ext: "kt",     color: "#94e2d5" },
  { to: "/perl",        text: "Perl",           ext: "pl",     color: "#cba6f7" },
  { to: "/scala",       text: "Scala",          ext: "scala",  color: "#a6e3a1" },
  { to: "/julia",       text: "Julia",          ext: "jl",     color: "#f9e2af" },
];

const NavigationLinks = () => {
  const baseUrl = window.location.origin;

  useEffect(() => {
    document.title = "NeuroCode - Gaurav Singh";
  }, []);

  return (
    <div className="flex-1" style={{ background: "var(--ide-bg)" }}>
      {/* Explorer header */}
      <div
        style={{
          background: "var(--ide-sidebar)",
          borderBottom: "1px solid var(--ide-border)",
          fontFamily: "'JetBrains Mono', monospace",
        }}
        className="px-4 py-2 flex items-center gap-2 text-xs text-[#6c7086] uppercase tracking-widest select-none"
      >
        <span>⬡</span>
        <span>Explorer</span>
        <span className="ml-auto text-[#a6e3a1] normal-case tracking-normal">
          {navLinks.length} languages
        </span>
      </div>

      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-120px)]">
        {/* Sidebar file tree */}
        <aside
          style={{
            background: "var(--ide-sidebar)",
            borderRight: "1px solid var(--ide-border)",
            minWidth: "220px",
            width: "220px",
          }}
          className="hidden lg:block shrink-0 overflow-y-auto"
        >
          <div
            style={{ fontFamily: "'JetBrains Mono', monospace", borderBottom: "1px solid var(--ide-border)" }}
            className="px-3 py-2 text-xs text-[#6c7086] uppercase tracking-widest select-none"
          >
            NEUROCODE
          </div>
          {navLinks.map(({ to, text, ext, color }) => (
            <Link
              key={to}
              to={`${baseUrl}${to}`}
              aria-label={`Open ${text} Editor`}
              className="flex items-center gap-2 px-4 py-1.5 text-sm hover:bg-[#313244] transition-colors group"
              style={{ fontFamily: "'JetBrains Mono', monospace", color: "#cdd6f4" }}
            >
              <span style={{ color, fontSize: "0.65rem" }} className="font-bold w-8 shrink-0 text-right opacity-70 group-hover:opacity-100">
                .{ext}
              </span>
              <span className="truncate text-[0.82rem]">{text}</span>
            </Link>
          ))}
        </aside>

        {/* Main content */}
        <main className="flex-1 p-6 lg:p-10">
          {/* Welcome tab */}
          <div
            style={{ borderBottom: "1px solid var(--ide-border)" }}
            className="flex items-center mb-6 overflow-x-auto"
          >
            <div
              className="ide-tab active"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              <span className="text-indigo-400">⬡</span>
              Welcome.md
            </div>
          </div>

          {/* Welcome content */}
          <div className="mb-10 max-w-2xl">
            <h1
              style={{ fontFamily: "'JetBrains Mono', monospace", color: "#cba6f7" }}
              className="text-3xl font-bold mb-2"
            >
              NeuroCode
            </h1>
            <p className="text-[#6c7086] text-sm mb-4" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              // AI-powered online IDE by Gaurav Singh
            </p>
            <p className="text-[#cdd6f4] text-sm leading-relaxed">
              Select a language from the sidebar or the grid below to open an editor.
              Write, run, generate, and share code — all in your browser.
            </p>
          </div>

          {/* Language grid */}
          <div
            style={{ borderBottom: "1px solid var(--ide-border)" }}
            className="flex items-center mb-4 overflow-x-auto"
          >
            <div
              className="ide-tab active"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              <span className="text-[#a6e3a1]">⬡</span>
              Languages
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-2">
            {navLinks.map(({ to, text, ext, color }, i) => (
              <Link
                key={to}
                to={`${baseUrl}${to}`}
                aria-label={`Navigate to ${text} Editor`}
                title={text}
                className="group flex items-center gap-2 px-3 py-2.5 rounded transition-all duration-150 hover:scale-[1.02]"
                style={{
                  background: "var(--ide-sidebar)",
                  border: "1px solid var(--ide-border)",
                  fontFamily: "'JetBrains Mono', monospace",
                  animationDelay: `${i * 30}ms`,
                }}
              >
                <span
                  className="text-[0.6rem] font-bold w-7 shrink-0 text-right opacity-60 group-hover:opacity-100 transition-opacity"
                  style={{ color }}
                >
                  .{ext}
                </span>
                <span className="text-[0.78rem] text-[#cdd6f4] truncate">{text}</span>
              </Link>
            ))}
          </div>
        </main>
      </div>

      <SharedLinks />
    </div>
  );
};

export default NavigationLinks;
