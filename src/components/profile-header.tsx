interface ProfileHeaderProps {
  name: string;
  subtitle: string;
  bio: string;
  photo: string;
}

export function ProfileHeader({ name, subtitle, bio, photo }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center animate-photo">
      {/* Photo */}
      <div className="w-[120px] h-[120px] md:w-[140px] md:h-[140px] rounded-full border-2 border-accent overflow-hidden bg-accent/30">
        <img
          src={photo}
          alt={name}
          width={140}
          height={140}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Name */}
      <h1 className="mt-4 font-display font-bold text-2xl md:text-[28px] text-primary leading-tight">
        {name}
      </h1>

      {/* Subtitle */}
      <p className="mt-1.5 text-sm font-body uppercase tracking-[0.15em] text-accent-hover font-medium">
        {subtitle}
      </p>

      {/* Bio */}
      <p className="mt-2 text-sm text-secondary font-body">{bio}</p>
    </header>
  );
}
