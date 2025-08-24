import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full flex justify-end gap-4 p-2.5 bg-white shadow z-50">
      <Link href="/" className="border border-black px-4 py-2 rounded-lg hover:bg-gray-100 transition">
        HOME
      </Link>
      <Link href="/episodes" className="border border-black px-4 py-2 rounded-lg hover:bg-gray-100 transition">
        EPISODES
      </Link>
      <Link href="/characters" className="border border-black px-4 py-2 rounded-lg hover:bg-gray-100 transition">
        CHARACTERS
      </Link>
    </nav>
  );
}
