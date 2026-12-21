export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-center md:flex-row lg:px-10">
        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} Aron Kyle D. Suarnaba.
          All rights reserved.
        </p>

        <p className="text-sm text-slate-500">
          GENESIS | Engineering Beyond Code
        </p>
      </div>
    </footer>
  );
}