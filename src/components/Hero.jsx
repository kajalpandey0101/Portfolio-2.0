import myPhoto from '../assets/me.png'
export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-64px)] flex-col justify-between overflow-hidden bg-white text-[#1c1411]">
      {/* Warm Orange / Peach Background Glow */}
      <div className="pointer-events-none absolute inset-x-0 bottom-10 mx-auto h-[460px] w-[460px] rounded-full bg-orange-400/35 blur-[100px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-orange-400/45 via-orange-300/20 to-transparent" />

      {/* Main 3-Column Hero Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-end gap-8 px-6 pt-10 md:grid-cols-12 md:gap-4">
        {/* Left Side: Headline & Bio */}
        <div className="flex flex-col justify-center self-center pb-8 md:col-span-4 md:pb-16">
          <h1 className="text-5xl font-bold leading-[0.95] tracking-tight lowercase sm:text-6xl">
            building
            <br />
            digital
            <br />
            products
          </h1>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-[#3a2e2a] sm:text-base">
            i engineer scalable backend systems, full-stack web apps, and clean
            digital experiences that solve real-world problems.
          </p>
        </div>

        {/* Center: Your Cutout Portrait */}
        {/* Center: Your Cutout Portrait */}
        <div className="relative flex items-end justify-center md:col-span-4">
          <img
            src={myPhoto}
            alt="Kajal Pandey"
            className="pointer-events-none h-[420px] w-auto max-w-none origin-bottom scale-[1.25] object-contain object-bottom drop-shadow-[0_12px_28px_rgba(219,119,48,0.25)] md:h-[370px] md:scale-[1.35]"
          />
        </div>
        {/* Right Side: Name, Role & CTA Button */}
        <div className="flex flex-col justify-center self-center pb-12 md:col-span-4 md:pb-16">
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-5xl font-bold leading-[0.95] tracking-tight lowercase sm:text-6xl">
              i&apos;m
              <br />
              kajal
              <br />
              pandey
            </h2>
            <p className="pt-1 text-right text-xs font-medium leading-snug text-[#2b1f1b] sm:text-sm">
              backend &amp;
              <br />
              full-stack
              <br />
              developer
            </p>
          </div>

          <div className="mt-8">
            <a
              href="#contact"
              className="inline-block rounded-full bg-[#1c1411] px-8 py-3.5 text-sm font-medium lowercase text-white transition-all hover:bg-[#332621]"
            >
              let&apos;s work together
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Warm Orange Skills Strip */}
      <div className="relative z-20 w-full bg-[#db7730] py-3.5 text-center text-sm font-medium tracking-wide text-white lowercase sm:text-base">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4">
          
          <span>Backend</span>
          <span>•</span>
          <span>Frontend</span>
          <span>•</span>
          <span>Quant enthusiast</span>
          <span>•</span>
          <span>Ai/Ml</span>
          
          
        </div>
      </div>
    </section>
  )
}