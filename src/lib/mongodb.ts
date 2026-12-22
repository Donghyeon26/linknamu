import { MongoClient } from "mongodb";

const DB_NAME = process.env.MONGODB_DB ?? "linknamu";

// 개발 모드의 핫 리로드마다 연결이 새로 생기지 않도록 전역에 캐시합니다.
const globalForMongo = globalThis as unknown as { _mongoClient?: Promise<MongoClient> };

function getClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 없습니다. .env.local 에 설정해 주세요.");
  }
  if (!globalForMongo._mongoClient) {
    globalForMongo._mongoClient = new MongoClient(uri).connect().catch((err) => {
      globalForMongo._mongoClient = undefined; // 실패하면 다음 요청에서 다시 시도
      throw err;
    });
  }
  return globalForMongo._mongoClient;
}

export async function getDb() {
  const client = await getClient();
  return client.db(DB_NAME);
}
