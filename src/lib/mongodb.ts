import "server-only";
import { MongoClient, type Collection } from "mongodb";

/**
 * 링크 하나의 클릭 수 문서.
 * 예: { _id: "github", href: "https://github.com/coevol", count: 5 }
 */
export type ClickDoc = {
  /** 링크 ID (profile.ts 의 id) */
  _id: string;
  /** 클릭한 링크 카드의 주소 */
  href: string;
  count: number;
};

const DB_NAME = "linktree";
const COLLECTION_NAME = "clicks";

// 개발 모드에서는 코드를 고칠 때마다 모듈이 다시 실행됩니다.
// 그때마다 새 연결을 만들지 않도록 연결을 globalThis 에 한 번만 보관합니다.
const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 없습니다. .env.local 을 확인해 주세요.");
  }
  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri)
      .connect()
      .catch((error) => {
        // 연결에 실패하면 다음 요청에서 다시 시도할 수 있게 비웁니다.
        globalForMongo._mongoClientPromise = undefined;
        throw error;
      });
  }
  return globalForMongo._mongoClientPromise;
}

export async function getClicksCollection(): Promise<Collection<ClickDoc>> {
  const client = await getClient();
  return client.db(DB_NAME).collection<ClickDoc>(COLLECTION_NAME);
}
