import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0">
        <div className="flex items-center gap-3">
          <span className="text-yellow-400 font-bold text-lg">LR</span>
          <span className="text-zinc-500 text-xs sm:text-sm">
            © 2026 Lionel Rakotomalala
          </span>
        </div>

        <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center">
          <Link href="#" className="text-zinc-500 text-xs sm:text-sm hover:text-white transition-colors">
            Confidentialité
          </Link>
          <Link href="#" className="text-zinc-500 text-xs sm:text-sm hover:text-white transition-colors">
            Mentions légales
          </Link>
          <span className="text-zinc-500 text-xs sm:text-sm flex items-center gap-1.5">
            <span className="text-yellow-400">✦</span> Fait avec passion
          </span>
        </div>
      </div>
    </footer>
  );
}
