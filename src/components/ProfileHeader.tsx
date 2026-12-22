import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative size-36 overflow-hidden rounded-full bg-indigo-500 shadow-[0_24px_48px_-16px_rgb(49_46_129/0.45),0_6px_16px_-4px_rgb(49_46_129/0.2)] ring-4 ring-white/80 sm:size-40">
        {image ? (
          <Image
            src={image}
            alt={`${name} 프로필 사진`}
            fill
            sizes="460px"
            // 현재 사진의 얼굴 위치에 맞춘 확대 값입니다. 사진을 바꾸면 함께 조정하세요.
            className="origin-[60%_39%] scale-[2.6] object-cover"
            priority
            unoptimized={image.startsWith("http")}
          />
        ) : (
          <span className="flex size-full items-center justify-center text-5xl font-bold text-white sm:text-6xl">
            {name.charAt(0)}
          </span>
        )}
        {/* 위쪽은 밝게, 아래쪽은 어둡게 눌러 입체감을 줍니다. */}
        <span
          aria-hidden
          className="absolute inset-0 rounded-full shadow-[inset_0_2px_4px_rgb(255_255_255/0.55),inset_0_-10px_20px_rgb(30_27_75/0.28)]"
        />
      </div>
      <h1 className="mt-7 text-2xl font-bold tracking-tight sm:text-3xl">{name}</h1>
      <p className="mt-2.5 text-sm text-slate-600 sm:text-base">{bio}</p>
    </header>
  );
}
