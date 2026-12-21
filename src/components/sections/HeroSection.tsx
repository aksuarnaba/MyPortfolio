import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Code2,
  Database,
  Cpu,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute right-[-15%] top-[-20%] h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="absolute bottom-[-30%] left-[-10%] h-[400px] w-[400px] rounded-full bg-violet-600/10 blur-[120px]" />
      </div>

      <div className="mx-auto grid min-h-[calc(100svh-80px)] max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-10">
        {/* Professional introduction */}
        <div>
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />

            <span className="text-xs font-medium tracking-widest text-cyan-300 uppercase">
              Software Engineering Portfolio
            </span>
          </div>

          <p className="mb-4 text-sm font-semibold tracking-[0.25em] text-slate-400 uppercase">
            Aron Kyle D. Suarnaba
          </p>

          <h1 className="max-w-3xl text-5xl leading-[1.08] font-bold tracking-tight sm:text-6xl xl:text-7xl">
            Engineering
            <br />
            Beyond
            <br />
            <span className="text-cyan-400">Code.</span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            I design and develop software systems that connect
            enterprise applications, manufacturing processes,
            and modern technologies.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-3 rounded-lg bg-cyan-400 px-6 py-4 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
            >
              Explore My Work
              <ArrowRight size={18} />
            </Link>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-lg border border-white/20 px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <ExternalLink size={18} />
              GitHub
            </a>
          </div>
        </div>

        {/* Temporary visual until the 3D milestone */}
        <div className="relative flex min-h-[360px] items-center justify-center lg:min-h-[520px]">
          <div className="absolute h-72 w-72 rounded-full border border-cyan-400/10 sm:h-96 sm:w-96" />

          <div className="absolute h-56 w-56 rotate-45 rounded-3xl border border-cyan-400/20 sm:h-72 sm:w-72" />

          <div className="relative flex h-48 w-48 items-center justify-center rounded-3xl border border-cyan-400/30 bg-slate-900/80 shadow-[0_0_100px_rgba(0,217,255,0.12)] backdrop-blur-xl sm:h-60 sm:w-60">
            <Cpu
              size={90}
              strokeWidth={1}
              className="text-cyan-400"
            />
          </div>

          <div className="absolute left-0 top-16 rounded-xl border border-white/10 bg-slate-900/90 p-4 shadow-xl sm:left-8">
            <Code2 className="text-cyan-400" size={24} />
            <p className="mt-2 text-xs text-slate-300">
              Software Engineering
            </p>
          </div>

          <div className="absolute bottom-16 right-0 rounded-xl border border-white/10 bg-slate-900/90 p-4 shadow-xl sm:right-8">
            <Database className="text-violet-400" size={24} />
            <p className="mt-2 text-xs text-slate-300">
              Systems Architecture
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}