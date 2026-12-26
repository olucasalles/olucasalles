import { LinkCard } from "@/components/link-card";
import { profile, groups, socialLinks } from "@/data/links";

export function LinksView() {
  return (
    <>
      <img src="/images/obra.webp" alt="" width={1080} height={2340} fetchPriority="high" className="scene" />
      <main className="relative mx-auto w-full max-w-[560px] px-5 pb-8 wide:mx-0 wide:ml-[5vw] wide:flex wide:min-h-svh wide:w-[42vw] wide:flex-col wide:justify-center wide:py-8">
        <header className="flex h-[119vw] items-start gap-4 pt-8 max-[359px]:pt-5 sm:h-[84vw] sm:gap-6 wide:h-auto wide:pt-0 wide:pb-7">
          <img
            src="/images/lucas.webp"
            alt="Lucas Sales sorrindo"
            width={480}
            height={600}
            className="w-[31%] max-w-[150px] shrink-0 rounded-2xl border border-white/25"
          />
          <div>
            <h1 className="font-display text-[clamp(27px,9vw,42px)] leading-none font-bold tracking-[-0.02em] wide:text-[clamp(26px,3vw,42px)]">{profile.name}</h1>
            {profile.bio.map((line) => (
              <p key={line} className="mt-2 text-[15px] leading-snug max-[359px]:text-[14px] sm:text-[17px] wide:text-[clamp(14px,1.2vw,17px)]">{line}</p>
            ))}
          </div>
        </header>
        {groups.map((group, g) => (
          <section key={group.title} className={g ? "mt-7" : ""}>
            <h2 className="mb-3 text-[15px] font-semibold text-nevoa">{group.title}</h2>
            <div className="grid gap-3">
              {group.links.map((link, i) => (
                <LinkCard key={link.url} {...link} featured={g === 0 && i === 0} />
              ))}
            </div>
          </section>
        ))}
        <footer className="mt-7 flex items-center justify-between">
          <div className="-ml-3 flex">
            {socialLinks.map(({ label, url }) => (
              <a key={url} href={url} target="_blank" rel="noopener" className="p-3 underline-offset-4 hover:underline">{label}</a>
            ))}
          </div>
          <a href="https://instagram.com/somos.tlx" target="_blank" rel="noopener" className="-mr-3 p-3">
            <img src="/images/tlx-logo-branco.svg" alt="TLX no Instagram" className="h-8 w-auto" />
          </a>
        </footer>
      </main>
    </>
  );
}
