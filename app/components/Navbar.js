export default function Navbar() {
  return (
    <nav className="bg-[#2b0a3d] text-white flex justify-between items-center px-8 py-4">

      <h1 className="text-xl font-bold">Portfolio.</h1>

      <div className="hidden md:flex gap-6 border border-white px-6 py-2 rounded-full">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </div>

      <a
        href="/contact"
        className="border border-white px-4 py-2 rounded-full hover:bg-white hover:text-black"
      >
        Contact ↗
      </a>
    </nav>
  );
}