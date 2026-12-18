const codingProfiles = [
  { name: 'GitHub', href: 'https://github.com/kajalpandey0101' },
  { name: 'LeetCode', href: 'https://leetcode.com/u/Kajal0024/' },
  { name: 'Codeforces', href: 'https://codeforces.com/profile/kajalllpandey333' },
]

const socialProfiles = [
  { name: 'YouTube', href: 'https://www.youtube.com/@sabkuch_padhlo' },
  { name: 'Instagram', href: 'https://www.instagram.com/idk.kashie?jplx=NGVvZWRjMnZhZTVv' },
]

const ArrowIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
)

export default function Footer() {
  return (
    <footer className="border-t border-zinc-900 bg-[#0a0a0a] py-12 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Coding Profiles */}
          <div>
            <p className="font-mono text-xs tracking-wider text-zinc-500 uppercase">
              Coding Profiles
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {codingProfiles.map((profile) => (
                <a
                  key={profile.name}
                  href={profile.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-[#141414] px-4 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-[#db7730] hover:text-[#db7730]"
                >
                  <span>{profile.name}</span>
                  <ArrowIcon />
                </a>
              ))}
            </div>
          </div>

          {/* Content & Socials */}
          <div>
            <p className="font-mono text-xs tracking-wider text-zinc-500 uppercase">
              Socials &amp; Content
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {socialProfiles.map((profile) => (
                <a
                  key={profile.name}
                  href={profile.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-[#141414] px-4 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-[#db7730] hover:text-[#db7730]"
                >
                  <span>{profile.name}</span>
                  <ArrowIcon />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-zinc-900 pt-6 text-xs text-zinc-500 sm:flex-row">
          
        </div>
      </div>
    </footer>
  )
}