interface SocialLink {
  platform: "instagram" | "threads" | "substack" | "youtube";
  url: string;
  label: string;
}

const icons: Record<SocialLink["platform"], React.ReactNode> = {
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  threads: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017C1.5 8.418 2.35 5.564 3.994 3.512 5.845 1.207 8.598.025 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.59 12c.025 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.96-.065-1.182.408-2.257 1.332-3.023.88-.73 2.088-1.146 3.496-1.212 1.024-.048 1.975.04 2.854.255-.09-.542-.28-.985-.57-1.322-.476-.555-1.258-.838-2.326-.842h-.056c-.834 0-1.885.232-2.685.925l-1.356-1.55c1.132-.98 2.592-1.494 4.04-1.494h.077c2.78.02 4.204 1.7 4.476 3.373a8.3 8.3 0 0 1 1.048.392c1.168.537 2.048 1.374 2.543 2.428.81 1.727.861 4.55-1.333 6.696-1.834 1.794-4.097 2.58-7.122 2.604Zm-.573-6.342c-.09 0-.18.002-.27.007-.97.044-1.735.328-2.28.843-.5.473-.736 1.06-.684 1.698.09 1.085 1.139 1.88 2.64 1.8 1.234-.066 1.975-.51 2.525-1.196.442-.552.758-1.3.942-2.244a11 11 0 0 0-2.873-.908Z" />
    </svg>
  ),
  substack: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
};

export function SocialIcons({ links }: { links: SocialLink[] }) {
  return (
    <nav
      className="mt-8 flex items-center justify-center gap-6"
      aria-label="Redes sociais"
    >
      {links.map(({ platform, url, label }) => (
        <a
          key={platform}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="text-muted transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:text-primary"
        >
          {icons[platform]}
        </a>
      ))}
    </nav>
  );
}
