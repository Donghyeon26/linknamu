"use client";

type Props = {
  title: string;
  url: string;
  clicks: number;
  onClick: () => void;
};

export default function LinkCard({ title, url, clicks, onClick }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-3xl border border-white/60 bg-white/35 px-6 py-5 text-center text-base font-semibold tracking-tight text-slate-800 shadow-[0_8px_24px_-12px_rgb(49_46_129/0.25),inset_0_1px_0_rgb(255_255_255/0.7)] backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 hover:bg-white/55 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 active:bg-white/65 sm:text-lg"
    >
      {/* 양쪽 칸의 너비가 같아 제목은 항상 가운데에 놓입니다. */}
      <span className="col-start-2">{title}</span>
      <span className="justify-self-end text-xs font-normal whitespace-nowrap text-slate-600 tabular-nums">
        {clicks.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
