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
      className="block w-full rounded-2xl border border-emerald-100 bg-white px-6 py-5 text-center text-lg font-semibold sm:py-6 sm:text-xl shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 active:translate-y-0"
    >
      {title}
    </a>
  );
}
