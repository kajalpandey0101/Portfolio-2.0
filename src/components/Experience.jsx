const CalendarIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-3.5 w-3.5 text-[#db7730]"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.8}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  </svg>
)

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-zinc-900 bg-[#0d0d0d] py-20 text-white"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <p className="text-sm font-medium tracking-wide text-[#db7730]">
          Journey
        </p>
        <h2 className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Education &amp; Experience
        </h2>

        {/* 2 Cards + Center Glowing Divider */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 md:grid-cols-[1fr_auto_1fr]">
          {/* LEFT CARD: Education */}
          <div className="self-start rounded-2xl border border-zinc-800 bg-[#141414] p-7 transition-all duration-300 hover:border-[#db7730]/50 hover:shadow-[0_0_30px_rgba(219,119,48,0.12)]">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#db7730]/30 bg-[#db7730]/10 text-[#db7730]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 14l9-5-9-5-9 5 9 5z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 14l6.16-3.422A12.083 12.083 0 0112 21a12.083 12.083 0 01-6.16-10.422L12 14z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Education</h3>
                <p className="text-sm text-zinc-400">
                  Building a strong foundation
                </p>
              </div>
            </div>

            <div className="relative mt-8 space-y-8 pl-6">
              <div className="absolute top-2 bottom-2 left-[5px] w-[1.5px] bg-zinc-800" />

              <div className="relative">
                <span className="absolute top-1.5 -left-6 h-3 w-3 rounded-full bg-[#db7730] shadow-[0_0_10px_rgba(219,119,48,0.85)]" />
                <h4 className="text-base font-semibold text-white">
                  IIT Madras
                </h4>
                <p className="mt-1 text-sm text-zinc-400">
                  B.S. in Data Science &amp; Applications
                </p>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-zinc-500">
                  <CalendarIcon /> 2024 – Present
                </p>
                <span className="mt-3 inline-block rounded-full border border-[#db7730]/40 bg-[#db7730]/15 px-3 py-1 text-xs font-medium text-[#db7730]">
                  Currently Pursuing
                </span>
              </div>

              <div className="border-t border-zinc-800/80" />

              <div className="relative">
                <span className="absolute top-1.5 -left-6 h-3 w-3 rounded-full bg-[#db7730] shadow-[0_0_10px_rgba(219,119,48,0.85)]" />
                <h4 className="text-base font-semibold text-white">
                  Diploma in Programming
                </h4>
                <p className="mt-1 text-sm text-zinc-400">
                  Software Development, DSA, DBMS &amp; System Fundamentals
                </p>
              </div>
            </div>
          </div>

          {/* CENTER VERTICAL GLOWING LINE */}
          <div className="relative hidden w-6 flex-col items-center justify-around py-10 md:flex">
            <div className="absolute inset-y-0 w-[1.5px] bg-gradient-to-b from-transparent via-[#db7730]/60 to-transparent" />
            <span className="relative z-10 h-3 w-3 rounded-full bg-[#db7730] shadow-[0_0_14px_rgba(219,119,48,1)]" />
            <span className="relative z-10 h-3 w-3 rounded-full bg-[#db7730] shadow-[0_0_14px_rgba(219,119,48,1)]" />
          </div>

          {/* RIGHT CARD: Experience */}
          <div className="rounded-2xl border border-zinc-800 bg-[#141414] p-7 transition-all duration-300 hover:border-[#db7730]/50 hover:shadow-[0_0_30px_rgba(219,119,48,0.12)]">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#db7730]/30 bg-[#db7730]/10 text-[#db7730]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20 7H4a2 2 0 00-2 2v9a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Experience</h3>
                <p className="text-sm text-zinc-400">
                  Turning ideas into impact
                </p>
              </div>
            </div>

            <div className="relative mt-8 space-y-6 pl-6">
              <div className="absolute top-2 bottom-2 left-[5px] w-[1.5px] bg-zinc-800" />

              {/* Item 1: Freelance Developer */}
              <div className="relative">
                <span className="absolute top-1.5 -left-6 h-3 w-3 rounded-full bg-[#db7730] shadow-[0_0_10px_rgba(219,119,48,0.85)]" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-base font-semibold text-white">
                    Freelance Developer
                  </h4>
                  <span className="rounded-full border border-[#db7730]/40 bg-[#db7730]/15 px-2.5 py-0.5 text-xs font-medium text-[#db7730]">
                    Backend &amp; Full-Stack
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                  Building custom web applications, scalable REST APIs, and
                  clean responsive interfaces for clients.
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500">
                  <CalendarIcon /> Jan 2026 – Present
                </p>
              </div>

              <div className="border-t border-zinc-800/80" />

              {/* Item 2: Open Source Contributor */}
              <div className="relative">
                <span className="absolute top-1.5 -left-6 h-3 w-3 rounded-full bg-[#db7730] shadow-[0_0_10px_rgba(219,119,48,0.85)]" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-base font-semibold text-white">
                    Open Source Contributor
                  </h4>
                  <span className="rounded-full border border-[#db7730]/40 bg-[#db7730]/15 px-2.5 py-0.5 text-xs font-medium text-[#db7730]">
                    GitHub
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                  Contributing bug fixes, Docker &amp; backend improvements, and
                  pull requests to open-source repositories.
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500">
                  <CalendarIcon /> Jan 2026 – Present
                </p>
              </div>

              <div className="border-t border-zinc-800/80" />

              {/* Item 3: Python Mentor */}
              <div className="relative">
                <span className="absolute top-1.5 -left-6 h-3 w-3 rounded-full bg-[#db7730] shadow-[0_0_10px_rgba(219,119,48,0.85)]" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-base font-semibold text-white">
                    Python Mentor
                  </h4>
                  <span className="rounded-full border border-[#db7730]/40 bg-[#db7730]/15 px-2.5 py-0.5 text-xs font-medium text-[#db7730]">
                    Teaching
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                  Mentoring students in Python, Flask, Jinja2, and web
                  fundamentals through hands-on coding sessions.
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500">
                  <CalendarIcon /> Jan 2026 – Present
                </p>
              </div>

              <div className="border-t border-zinc-800/80" />

              {/* Item 4: Backend Developer — MarkMyMeet */}
              <div className="relative">
                <span className="absolute top-1.5 -left-6 h-3 w-3 rounded-full bg-[#db7730] shadow-[0_0_10px_rgba(219,119,48,0.85)]" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-base font-semibold text-white">
                    Backend Developer — MarkMyMeet
                  </h4>
                  <span className="rounded-full border border-[#db7730]/40 bg-[#db7730]/15 px-2.5 py-0.5 text-xs font-medium text-[#db7730]">
                    Backend
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                  Developed and maintained backend APIs and database schemas for
                  a patient appointment booking platform, handling scheduling
                  workflows, slot management, and secure user authentication.
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500">
                  <CalendarIcon /> Jan 2025 – Mar 2025
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
