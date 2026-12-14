
function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">

      <div className="max-w-2xl w-full">

        <nav className="flex justify-between items-center mb-24">
          <h2 className="text-xl font-bold tracking-tight">
            Rishabh<span className="text-blue-500">.</span>
          </h2>

          <span className="text-sm text-slate-400">
            Developer Portfolio
          </span>
        </nav>

        <section>
          <p className="text-blue-400 text-sm font-medium mb-4">
            HELLO, I'M
          </p>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Rishabh Sharma.
          </h1>

          <h2 className="text-2xl md:text-3xl text-slate-400 mb-6">
            Developer & Problem Solver.
          </h2>

          <p className="text-slate-400 leading-8 max-w-lg mb-10">
            I enjoy building applications, exploring
            new technologies, and solving challenging
            problems through code.
          </p>

          {/* Links */}
          <div className="flex flex-wrap gap-4">

            <a
              href="https://github.com/Rishabh426"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition"
            >
              GitHub ↗
            </a>

            <a
              href="https://leetcode.com/u/Rishabh__1234"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-slate-700 hover:border-slate-400 px-6 py-3 rounded-lg transition"
            >
              LeetCode ↗
            </a>

          </div>
        </section>

        <footer className="mt-32 border-t border-slate-800 pt-6">
          <p className="text-sm text-slate-500">
            © 2026 Rishabh Sharma. Built with React & Tailwind CSS.
          </p>
        </footer>

      </div>
    </main>
  );
}

export default App;
