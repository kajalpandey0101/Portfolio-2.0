import { useState } from 'react'

const EMAIL = 'kajalllpandey333@gmail.com'
const LINKEDIN_URL = 'www.linkedin.com/in/kajal-pandey-47b835454'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section
      id="contact"
      className="border-t border-zinc-900 bg-[#0d0d0d] py-20 text-white"
    >
      <div className="mx-auto max-w-6xl px-6">
        
        <h2 className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Let&apos;s Connect
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400">
          Open to backend &amp; full-stack internships, freelance projects, and
          interesting collaborations. Reach out directly via email or LinkedIn.
        </p>

        {/* Direct Contact Cards: Email & LinkedIn */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {/* Email Card */}
          <div className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#141414] p-6 transition-all duration-300 hover:border-[#db7730]">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#db7730]/30 bg-[#db7730]/10 text-[#db7730]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="cursor-pointer rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-[#db7730] hover:text-[#db7730]"
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            <div className="mt-6">
              <p className="text-xs font-medium tracking-wider text-zinc-500 uppercase">
                Email
              </p>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-1 block break-all text-lg font-semibold text-white transition-colors hover:text-[#db7730]"
              >
                {EMAIL}
              </a>
            </div>
          </div>

          {/* LinkedIn Card */}
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#141414] p-6 transition-all duration-300 hover:border-[#db7730]"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#db7730]/30 bg-[#db7730]/10 text-[#db7730]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </div>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#db7730]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 17L17 7M7 7h10v10"
                />
              </svg>
            </div>

            <div className="mt-6">
              <p className="text-xs font-medium tracking-wider text-zinc-500 uppercase">
                LinkedIn
              </p>
              <p className="mt-1 text-lg font-semibold text-white transition-colors group-hover:text-[#db7730]">
                Connect on LinkedIn
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}