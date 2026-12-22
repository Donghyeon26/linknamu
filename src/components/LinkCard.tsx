"use client";

type Props = {
  id: string;
  title: string;
  url: string;
};

function trackClick(linkId: string) {
  const body = JSON.stringify({ linkId });
  // sendBeacon 은 페이지를 떠나도 요청이 끝까지 전송됩니다.
  if (navigator.sendBeacon?.("/api/click", new Blob([body], { type: "application/json" }))) return;
  fetch("/api/click", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(
    () => {},
  );
}

export default function LinkCard({ id, title, url }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackClick(id)}
      className="block w-full rounded-3xl border border-white/60 bg-white/35 px-6 py-5 text-center text-base font-semibold tracking-tight text-slate-800 shadow-[0_8px_24px_-12px_rgb(49_46_129/0.25),inset_0_1px_0_rgb(255_255_255/0.7)] backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 hover:bg-white/55 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 active:bg-white/65 sm:text-lg"
    >
      {title}
    </a>
  );
}
