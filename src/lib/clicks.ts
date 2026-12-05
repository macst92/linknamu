import { getMongoClient } from "./mongodb";

export interface ClickStore {
  increment(id: string): Promise<void>;
  getAll(): Promise<Record<string, number>>;
}

interface ClickDoc {
  _id: string;
  count: number;
}

/** MongoDB Atlas 에 링크별 클릭 수를 저장한다. 문서 하나 = 링크 하나 ({ _id: 링크 id, count }). */
export function createMongoClickStore(uri: string, dbName: string): ClickStore {
  const collection = async () => (await getMongoClient(uri)).db(dbName).collection<ClickDoc>("clicks");
  return {
    async increment(id) {
      await (await collection()).updateOne({ _id: id }, { $inc: { count: 1 } }, { upsert: true });
    },
    async getAll() {
      const docs = await (await collection()).find().toArray();
      return Object.fromEntries(docs.map((d) => [d._id, d.count]));
    },
  };
}

/** DB 없이 개발할 때 쓰는 메모리 저장소. 서버를 다시 켜면 집계가 사라진다. */
export function createMemoryClickStore(): ClickStore {
  const counts: Record<string, number> = {};
  return {
    async increment(id) {
      counts[id] = (counts[id] ?? 0) + 1;
    },
    async getAll() {
      return { ...counts };
    },
  };
}

const globalForClicks = globalThis as unknown as { _clickStore?: ClickStore };

export function getClickStore(): ClickStore {
  if (!globalForClicks._clickStore) {
    const uri = process.env.MONGODB_URI;
    if (uri) {
      globalForClicks._clickStore = createMongoClickStore(uri, process.env.MONGODB_DB || "linknamu");
    } else {
      if (process.env.NODE_ENV === "production") {
        console.warn("[링크나무] MONGODB_URI 가 없어 클릭 수를 메모리에만 저장합니다. 재시작하면 사라집니다.");
      }
      globalForClicks._clickStore = createMemoryClickStore();
    }
  }
  return globalForClicks._clickStore;
}
