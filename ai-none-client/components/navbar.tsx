import Link from "next/link";
import { BrainCircuit, House, CloudSun, NotebookText } from "lucide-react";
import Header from "./dropdown";
// import { getUser } from "@/lib/auth";

export default async function Navbar() {
  // const user = await getUser();

  return (
    <nav className="sticky bg-black">
      <div className="flex h-16  top-4 z-50 mx-4  rounded-2xl border border-zinc-800 bg-zinc-900/90 backdrop-blur-lg shadow-lg md:mx-10 items-center justify-between px-4 py-10 md:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500 text-black">
            <BrainCircuit size={20} />
          </div>

          <div className="hidden sm:block">
            <h1 className="text-lg font-bold text-white">
              AI Weather Task App
            </h1>
            <p className="text-xs text-zinc-500">AI Productivity</p>
          </div>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/"
            className="rounded-xl p-2.5 text-zinc-300 transition hover:bg-zinc-800 hover:text-green-400"
          >
            <House size={20} />
          </Link>

          <Link
            href="/weather"
            className="rounded-xl p-2.5 text-zinc-300 transition hover:bg-zinc-800 hover:text-green-400"
          >
            <CloudSun size={20} />
          </Link>

          <Link
            href="/notes"
            className="rounded-xl p-2.5 text-zinc-300 transition hover:bg-zinc-800 hover:text-green-400"
          >
            <NotebookText size={20} />
          </Link>

          <Header />
        </div>
      </div>
    </nav>
  );
}
