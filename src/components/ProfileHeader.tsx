import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  avatarUrl?: string;
};

export default function ProfileHeader({ name, bio, avatarUrl }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative h-42 w-42 overflow-hidden rounded-full ring-4 ring-white shadow-lg dark:ring-neutral-800 sm:h-48 sm:w-48">
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt={`${name} 프로필 사진`}
            fill
            sizes="192px"
            className="object-cover"
            priority
          />
        ) : (
          <div
            aria-label={`${name} 프로필 사진`}
            role="img"
            className="flex h-full w-full items-center justify-center bg-linear-to-br from-emerald-400 to-teal-600 text-6xl font-bold text-white"
          >
            {name.charAt(0)}
          </div>
        )}
      </div>

      <h1 className="mt-5 text-xl font-bold tracking-wide sm:text-2xl">
        {name}
      </h1>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 sm:text-base">
        {bio}
      </p>
    </header>
  );
}
