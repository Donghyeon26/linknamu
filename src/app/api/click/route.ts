import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { getDb } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number; updatedAt: Date };

const linkIds = new Set(profile.links.map((link) => link.id));

// 링크 클릭 1회 기록: POST /api/click  { "linkId": "github" }
export async function POST(request: Request) {
  let linkId: unknown;
  try {
    linkId = (await request.json())?.linkId;
  } catch {
    return NextResponse.json({ error: "잘못된 요청 본문입니다." }, { status: 400 });
  }

  if (typeof linkId !== "string" || !linkIds.has(linkId)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const db = await getDb();
    const doc = await db
      .collection<ClickDoc>("clicks")
      .findOneAndUpdate(
        { _id: linkId },
        { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
        { upsert: true, returnDocument: "after" },
      );
    return NextResponse.json({ id: linkId, clicks: doc?.count ?? 0 });
  } catch (err) {
    console.error("클릭 기록 실패:", err);
    return NextResponse.json({ error: "클릭을 기록하지 못했습니다." }, { status: 500 });
  }
}

// 링크별 클릭 수 조회: GET /api/click
export async function GET() {
  try {
    const db = await getDb();
    const docs = await db.collection<ClickDoc>("clicks").find().toArray();
    const counts = Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
    const result = profile.links.map((link) => ({ id: link.id, title: link.title, clicks: counts[link.id] ?? 0 }));
    return NextResponse.json(result);
  } catch (err) {
    console.error("클릭 수 조회 실패:", err);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}
