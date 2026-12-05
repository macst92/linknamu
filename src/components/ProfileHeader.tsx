import Image from "next/image";
import type { Profile } from "@/lib/links";

export function ProfileHeader({ profile }: { profile: Profile }) {
  const initial = Array.from(profile.name)[0] ?? "?";
  return (
    <header className="mb-11 text-center">
      {/* 흰 테두리 + 아래로 번지는 따뜻한 그림자, 안쪽 하이라이트(after)로 살짝 입체감을 준다 */}
      <div className="relative mx-auto mb-7 aspect-square w-[clamp(116px,34vw,140px)] overflow-hidden rounded-full bg-leaf text-on-leaf shadow-[0_0_0_4px_var(--color-sheet),0_2px_6px_rgb(120_60_30/0.1),0_22px_40px_-14px_rgb(150_70_30/0.45)] after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:shadow-[inset_0_2px_6px_rgb(255_255_255/0.35),inset_0_-10px_18px_rgb(60_25_10/0.14)]">
        {profile.avatar ? (
          <Image
            src={profile.avatar}
            alt={`${profile.name} 프로필 사진`}
            width={280}
            height={280}
            priority
            // 외부 주소(예: placehold.co 의 SVG)는 최적화 서버를 거치지 않고 그대로 불러온다.
            unoptimized={/^https?:\/\//.test(profile.avatar)}
            className="size-full object-cover"
          />
        ) : (
          <span aria-hidden="true" className="grid size-full place-items-center text-[clamp(44px,12vw,56px)] font-bold">
            {initial}
          </span>
        )}
      </div>
      <h1 className="text-[22px] font-bold tracking-tight text-muted">{profile.name}</h1>
      {profile.bio && (
        <p className="mt-2 text-[clamp(19px,5.3vw,25px)] leading-snug font-bold tracking-tight text-balance">
          {profile.bio}
        </p>
      )}
    </header>
  );
}
