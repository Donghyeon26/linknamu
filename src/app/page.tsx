import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-7 pt-16 pb-8 sm:px-8 sm:pt-24 sm:pb-10">
      <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />

      <LinkList links={profile.links} />

      <footer className="mt-auto pt-16 text-center text-xs tracking-widest text-slate-600">링크나무</footer>
    </main>
  );
}
