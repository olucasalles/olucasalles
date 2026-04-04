interface FeaturedLinkProps {
  label: string;
  url: string;
  emoji: string;
  description?: string;
}

export function FeaturedLink({ label, url, emoji, description }: FeaturedLinkProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group block w-full bg-accent px-6 py-4 text-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-accent-hover hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(27,42,74,0.3)]"
    >
      <span className="flex items-center justify-center gap-2.5">
        <span className="text-lg" aria-hidden="true">
          {emoji}
        </span>
        <span className="font-body font-semibold text-base text-primary">
          {label}
        </span>
      </span>
      {description && (
        <span className="block mt-1 text-xs text-secondary/70">{description}</span>
      )}
    </a>
  );
}
