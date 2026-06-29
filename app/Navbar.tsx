import Link from "next/link";
export default function Navbar() {
  return (
    <nav>
      <div className="flex p-4 gap-5 mt-2 justify-between bg-olive-400 text-red-900">
        <div className="flex gap-5">
          <Link href="/">HOME</Link>
          <Link href="/shows">SHOWS</Link>
          <Link href="/stand-ups">STAND-UPS</Link>
          <Link href="/about">ABOUT</Link>
        </div>
        <div className="flex gap-3">
          <button className="border rounded p-1">◑</button>
          <button className="border rounded p-1">Let's connect</button>
        </div>
      </div>
    </nav>
  );
}
