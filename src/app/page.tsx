import { LinkList } from "@/components/LinkList";
import { ProfileHeader } from "@/components/ProfileHeader";
import { links, profile } from "@/lib/site";

export default function Home() {
  return (
    <>
      <ProfileHeader profile={profile} />
      <LinkList links={links} />
      <footer className="mt-14 text-center text-[12px] tracking-wide text-muted/80">🌱 링크나무</footer>
    </>
  );
}
