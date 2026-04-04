import { ProfileHeader } from "@/components/profile-header";
import { FeaturedLink } from "@/components/featured-link";
import { LinkCard } from "@/components/link-card";
import { SocialIcons } from "@/components/social-icons";
import { Footer } from "@/components/footer";
import {
  profile,
  featuredLinks,
  secondaryLinks,
  socialLinks,
  footer,
} from "@/data/links";

export default function LinksPage() {
  return (
    <div className="min-h-svh bg-base flex flex-col items-center relative overflow-hidden">
      {/* Ambient glow — subtle navy radial at top */}
      <div
        className="pointer-events-none fixed top-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-100"
        style={{
          background:
            "radial-gradient(ellipse, rgba(27,42,74,0.12) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[480px] mx-auto px-5 py-12 flex flex-col items-center">
        {/* Profile */}
        <ProfileHeader {...profile} />

        {/* Links */}
        <div className="mt-8 w-full space-y-3 stagger">
          {featuredLinks.map((link) => (
            <FeaturedLink key={link.url} {...link} />
          ))}
          {secondaryLinks.map((link) => (
            <LinkCard key={link.url} {...link} />
          ))}
        </div>

        {/* Social */}
        <SocialIcons links={socialLinks} />

        {/* Footer */}
        <Footer {...footer} />
      </div>
    </div>
  );
}
