interface FooterProps {
  tagline: string;
  copyright: string;
}

export function Footer({ tagline, copyright }: FooterProps) {
  return (
    <footer className="mt-12 flex flex-col items-center text-center">
      <p className="text-[13px] italic text-muted font-body">{tagline}</p>
      <p className="mt-1 text-xs text-faint font-body">{copyright}</p>
    </footer>
  );
}
