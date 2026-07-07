import { House, NotebookText, CloudSun } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  const aTag = " bg-gray-800 py-2 px-2 ";
  return (
    <nav className="border-b border-zinc-800 rounded-2xl mb-10 mt-10 bg-zinc-900">
      <div className="max-w-11/12 px-3 mx-auto h-16 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-green-500">AI Notes</h1>
        <div className="flex gap-4">
          <Link href="/" className="rounded-lg px-4 py-2 hover:bg-zinc-800">
            <House />
          </Link>

          <Link href="/weather" className="rounded-lg px-4 py-2 hover:bg-zinc-800">
            <CloudSun />
          </Link>

          <Link href="/notes" className="rounded-lg px-4 py-2 hover:bg-zinc-800">
            <NotebookText />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
