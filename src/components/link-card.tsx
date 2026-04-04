interface LinkCardProps {
  label: string;
  url: string;
  emoji?: string;
}

export function LinkCard({ label, url, emoji }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group block w-full border border-edge bg-transparent px-6 py-4 text-center transition-all duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:border-edge-active hover:bg-accent-subtle"
    >
      <span className="flex items-center justify-center gap-2.5">
        {emoji && (
          <span className="text-base" aria-hidden="true">
            {emoji}
          </span>
        )}
        <span className="font-body text-[15px] text-primary">{label}</span>
      </span>
    </a>
  );
}
