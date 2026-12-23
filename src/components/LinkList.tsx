"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;
type ClickResult = { id: string; clicks: number };

// 응답이 늦게 도착해도 더 최신인(큰) 값이 유지되도록 합칩니다.
function mergeCounts(prev: Counts, results: ClickResult[]): Counts {
  const next = { ...prev };
  for (const { id, clicks } of results) next[id] = Math.max(next[id] ?? 0, clicks);
  return next;
}

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    const controller = new AbortController();

    async function loadCounts() {
      try {
        const res = await fetch("/api/click", { cache: "no-store", signal: controller.signal });
        if (!res.ok) return;
        const results: ClickResult[] = await res.json();
        setCounts((prev) => mergeCounts(prev, results));
      } catch {
        // 불러오지 못해도 링크는 그대로 쓸 수 있도록 0회 표시를 유지합니다.
      }
    }

    loadCounts();
    return () => controller.abort();
  }, []);

  async function handleClick(linkId: string) {
    try {
      const res = await fetch("/api/click", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ linkId }),
        keepalive: true, // 페이지를 떠나도 요청이 끝까지 전송됩니다.
      });
      if (!res.ok) return;
      const result: ClickResult = await res.json();
      setCounts((prev) => mergeCounts(prev, [result]));
    } catch {
      // 기록에 실패해도 링크 이동은 막지 않습니다.
    }
  }

  return (
    <ul className="mt-12 flex flex-col gap-5 sm:mt-14">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            url={link.url}
            clicks={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
