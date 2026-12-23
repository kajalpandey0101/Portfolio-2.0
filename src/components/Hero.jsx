export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white text-[#1c1411]">
      {/* Subtle Warm Orange Glow */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-20 mx-auto h-56 w-96 rounded-full bg-[#db7730]/20 blur-[90px]" />

      {/* Tight Centered Hero Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 py-10 text-center md:py-12">
        {/* Big Name Headline */}
        <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-[#1c1411] sm:text-6xl md:text-7xl">
          Hi, I&apos;m <span className="text-[#db7730]">Kajal Pandey</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-3 text-xl font-semibold tracking-tight text-[#1c1411] sm:text-2xl">
          Building Digital Products
        </p>

        {/* Bio */}
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#3a2e2a] sm:text-base">
          I engineer scalable backend systems, full-stack web apps, and clean
          digital experiences that solve real-world problems.
        </p>

        {/* CTA Button */}
        <div className="mt-6">
          <a
            href="#contact"
            className="inline-block rounded-full bg-[#1c1411] px-8 py-3 text-sm font-medium text-white transition-all hover:bg-[#db7730]"
          >
            Let&apos;s Work Together
          </a>
        </div>
      </div>

      {/* Bottom Orange Strip */}
      <div className="relative z-20 w-full bg-[#db7730] py-3 text-center text-sm font-medium tracking-wide text-white sm:text-base">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4">
          <span>Backend</span>
          <span>•</span>
          <span>Frontend</span>
          <span>•</span>
          <span>Quant Enthusiast</span>
          <span>•</span>
          <span>AI/ML</span>
        </div>
      </div>
    </section>
  )
}

          
  