import ProfileHeader from "@/components/ProfileHeader";
import LinkCard from "@/components/LinkCard";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="relative flex flex-1 justify-center px-5 py-12 sm:py-16">
      <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
        <ThemeToggle />
      </div>

      <main className="flex w-full max-w-md flex-col items-center">
        <ProfileHeader
          name={profile.name}
          bio={profile.bio}
          avatarUrl={profile.avatarUrl}
        />

        <nav aria-label="링크 목록" className="mt-10 w-full max-w-xs">
          <ul className="flex flex-col gap-4">
            {profile.links.map((link) => (
              <li key={link.id}>
                <LinkCard {...link} />
              </li>
            ))}
          </ul>
        </nav>

        <footer className="mt-12 text-xs text-neutral-400 dark:text-neutral-600">
          링크나무
        </footer>
      </main>
    </div>
  );
}
