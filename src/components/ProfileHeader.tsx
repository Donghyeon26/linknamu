import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative size-36 overflow-hidden rounded-full bg-emerald-600 shadow-md ring-4 ring-white sm:size-44">
        {image ? (
          <Image src={image} alt={`${name} 프로필 사진`} fill sizes="176px" className="object-cover" priority />
        ) : (
          <span className="flex size-full items-center justify-center text-5xl font-bold text-white sm:text-6xl">
            {name.charAt(0)}
          </span>
        )}
      </div>
      <h1 className="mt-5 text-2xl font-bold sm:text-3xl">{name}</h1>
      <p className="mt-2 text-base text-slate-600 sm:text-lg">{bio}</p>
    </header>
  );
}
