import type { NextRequest } from "next/server";
import { getClicksCollection } from "@/lib/mongodb";
import { profile } from "@/data/profile";

/** 링크 하나의 클릭 수를 1 올리고, 바뀐 값을 돌려줍니다. 예: { "id": "github", "count": 43 } */
export async function POST(_req: NextRequest, ctx: RouteContext<"/api/clicks/[id]">) {
  const { id } = await ctx.params;

  // profile.ts 에 등록된 링크만 집계해서, 아무 ID 로나 DB 에 문서가 쌓이지 않게 합니다.
  if (!profile.links.some((link) => link.id === id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 404 });
  }

  try {
    const clicks = await getClicksCollection();
    // 문서가 없으면 새로 만들고(upsert), 있으면 count 를 1 올립니다. 동시에 눌려도 안전합니다.
    const doc = await clicks.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return Response.json({ id, count: doc?.count ?? 1 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
