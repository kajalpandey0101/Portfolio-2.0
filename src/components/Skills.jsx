const rowOne = [
  'python',
  'django',
  'django rest framework',
  'fastapi',
  'flask',
  'postgresql',
  'sql',
  'rest apis',
]

const rowTwo = [
  'react',
  'vue.js',
  'javascript',
  'tailwind css',
  'html & css',
  'c++',
  'dsa',
  'git & github',
]

function MarqueeRow({ items, direction = 'left' }) {
  const animationClass =
    direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'

  return (
    <div className="marquee-wrapper relative overflow-hidden py-3">
      {/* Left & Right Soft Black Fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0d0d0d] to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0d0d0d] to-transparent sm:w-24" />

      <div className={`flex w-max ${animationClass}`}>
        {[0, 1].map((dupIndex) => (
          <div key={dupIndex} className="flex shrink-0 items-center gap-5 pr-5">
            {items.map((skill) => (
              <span
                key={`${dupIndex}-${skill}`}
                className="rounded-full border border-[#db7730]/50 bg-zinc-900/90 px-5 py-2.5 text-sm font-medium text-zinc-100 lowercase shadow-[0_0_16px_rgba(219,119,48,0.35)] transition-all duration-300 hover:border-[#db7730] hover:bg-[#db7730]/15 hover:text-[#db7730] hover:shadow-[0_0_24px_rgba(219,119,48,0.7)]"
              >
                {skill}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="bg-[#0d0d0d] py-16 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-medium tracking-wide text-[#db7730] lowercase">
          
        </p>
        <h2 className="mt-2 text-4xl font-bold tracking-tight text-white  sm:text-5xl">
          Skills &amp; Tools
        </h2>
      </div>

      {/* Scrolling Rows */}
      <div className="mt-10 flex flex-col gap-4">
        <MarqueeRow items={rowOne} direction="left" />
        <MarqueeRow items={rowTwo} direction="right" />
      </div>
    </section>
  )
}