import { connection } from "next/server";
import { getClicksCollection } from "@/lib/mongodb";
import { profile } from "@/data/profile";

/** 모든 링크의 클릭 수를 한 번에 돌려줍니다. 예: { "counts": { "github": 42, "blog": 7 } } */
export async function GET() {
  // 빌드 시점에 미리 만들어 두지 않고, 요청이 올 때마다 DB 에서 읽습니다.
  await connection();

  try {
    const ids = profile.links.map((link) => link.id);
    const clicks = await getClicksCollection();
    const docs = await clicks.find({ _id: { $in: ids } }).toArray();

    // 아직 한 번도 클릭되지 않은 링크는 0으로 채웁니다.
    const counts: Record<string, number> = Object.fromEntries(ids.map((id) => [id, 0]));
    for (const doc of docs) counts[doc._id] = doc.count;

    return Response.json({ counts });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}
