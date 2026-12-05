import Image from "next/image";
import type { Profile } from "@/lib/links";

export function ProfileHeader({ profile }: { profile: Profile }) {
  const initial = Array.from(profile.name)[0] ?? "?";
  return (
    <header className="mb-9 text-center">
      <div className="mx-auto mb-8 aspect-square w-[58%] max-w-[260px] overflow-hidden rounded-full bg-leaf text-on-leaf shadow-[0_0_0_6px_var(--color-sheet),0_18px_40px_-14px_rgb(21_128_61/0.5)]">
        {profile.avatar ? (
          <Image
            src={profile.avatar}
            alt={`${profile.name} 프로필 사진`}
            width={260}
            height={260}
            priority
            // 외부 주소(예: placehold.co 의 SVG)는 최적화 서버를 거치지 않고 그대로 불러온다.
            unoptimized={/^https?:\/\//.test(profile.avatar)}
            className="size-full object-cover"
          />
        ) : (
          <span aria-hidden="true" className="grid size-full place-items-center text-[clamp(56px,16vw,104px)] font-bold">
            {initial}
          </span>
        )}
      </div>
      <h1 className="text-[17px] font-bold text-muted">{profile.name}</h1>
      {profile.bio && (
        <p className="mt-1.5 text-[clamp(24px,6.4vw,30px)] leading-tight font-bold tracking-tight text-balance">
          {profile.bio}
        </p>
      )}
    </header>
  );
}
