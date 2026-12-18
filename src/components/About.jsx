import SwingingCat from './SwingingCat'

export default function About() {
  return (
    <section id="about" className="overflow-hidden bg-white pt-10 pb-6 text-[#1c1411]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-6 md:grid-cols-12">
        {/* Left Side: Big Heading & Description */}
        <div className="md:col-span-7 md:pt-6">
          <h2 className="text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl">
            About Me
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#3a2e2a] sm:text-lg">
            Hey, I'm Kajal.

I'm a Data Science student at IIT Madras with a genuine curiosity for technology and the way things work behind the scenes.

I enjoy turning ideas into functional products, exploring new technologies, and building solutions that go beyond just writing code. From developing backend systems to experimenting with data and solving programming challenges, I'm always looking for something new to learn and build.

I believe good developers don't just write code  they understand problems, think critically, and create things that make a difference.
          </p>
        </div>

        {/* Right Side: Animated Cat with Soft Black Glow */}
        <div className="relative flex items-center justify-center md:col-span-5">
          {/* Soft Black Glow Behind Cat */}
          <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-black/25 blur-[95px]" />

          {/* Cat on top of glow */}
          <div className="relative z-10">
            <SwingingCat />
          </div>
        </div>
      </div>
    </section>
  )
}