import { LinkList } from "@/components/LinkList";
import { ProfileHeader } from "@/components/ProfileHeader";
import { links, profile } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="rounded-[32px] border border-line bg-sheet px-[clamp(20px,5vw,32px)] pt-[clamp(32px,7vw,48px)] pb-[clamp(36px,8vw,56px)] shadow-[0_1px_2px_rgb(20_35_26/0.05),0_24px_60px_-28px_rgb(21_128_61/0.35)] backdrop-blur-md">
        <ProfileHeader profile={profile} />
        <LinkList links={links} />
      </section>
      <footer className="mt-10 text-center text-[13px] text-muted">🌱 링크나무</footer>
    </>
  );
}
