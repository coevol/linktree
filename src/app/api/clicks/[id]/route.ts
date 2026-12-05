import type { NextRequest } from "next/server";
import { getClicksCollection } from "@/lib/mongodb";
import { profile } from "@/data/profile";

/** 링크 하나의 클릭 수를 1 올리고, 바뀐 값을 돌려줍니다. 예: { "id": "github", "count": 43 } */
export async function POST(_req: NextRequest, ctx: RouteContext<"/api/clicks/[id]">) {
  const { id } = await ctx.params;

  // profile.ts 에 등록된 링크만 집계해서, 아무 ID 로나 DB 에 문서가 쌓이지 않게 합니다.
  const link = profile.links.find((item) => item.id === id);
  if (!link) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 404 });
  }

  try {
    const clicks = await getClicksCollection();
    // 문서가 없으면 새로 만들고(upsert), 있으면 count 를 1 올립니다. 동시에 눌려도 안전합니다.
    // href 에는 클릭한 카드의 주소를 기록합니다. 주소가 바뀌면 다음 클릭 때 새 주소로 갱신됩니다.
    // $inc 대신 파이프라인 $set 을 쓰는 이유: 새 문서도 _id, href, count 순서로 저장되게 하려고.
    // ($set + $inc 로 upsert 하면 MongoDB 가 새 키를 알파벳순으로 넣어 count 가 href 앞에 옵니다.)
    const doc = await clicks.findOneAndUpdate(
      { _id: id },
      [{ $set: { href: link.url, count: { $add: [{ $ifNull: ["$count", 0] }, 1] } } }],
      { upsert: true, returnDocument: "after" },
    );
    return Response.json({ id, count: doc?.count ?? 1 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
