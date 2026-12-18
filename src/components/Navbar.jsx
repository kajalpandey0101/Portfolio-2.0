export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        {/* Brand / Name */}
        <a href="#" className="text-lg font-semibold tracking-tight text-white">
          kajal<span className="text-zinc-500">.dev</span>
        </a>

        {/* Navigation Links */}
        <div className="flex items-center gap-6 text-sm text-zinc-400">
          <a href="#projects" className="transition-colors hover:text-white">
            Projects
          </a>
          <a href="#skills" className="transition-colors hover:text-white">
            Skills
          </a>
          <a
            href="#contact"
            className="rounded-full bg-white px-4 py-1.5 font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  )
}