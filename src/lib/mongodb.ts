import { MongoClient } from "mongodb";

const globalForMongo = globalThis as unknown as { _mongoClient?: Promise<MongoClient> };

/**
 * MongoClient 를 하나만 만들어 재사용한다.
 * 개발 서버의 핫 리로드나 서버리스 함수 재사용 때 연결이 계속 늘어나지 않도록 globalThis 에 보관한다.
 */
export function getMongoClient(uri: string): Promise<MongoClient> {
  if (!globalForMongo._mongoClient) {
    globalForMongo._mongoClient = new MongoClient(uri).connect().catch((err) => {
      globalForMongo._mongoClient = undefined; // 다음 요청에서 다시 연결을 시도한다
      throw err;
    });
  }
  return globalForMongo._mongoClient;
}
