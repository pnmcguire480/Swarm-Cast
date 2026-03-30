import type { Apiary, Hive } from "@/types";
import type { Inspection } from "@/types/inspection";
import { type DBSchema, type IDBPDatabase, openDB } from "idb";

export interface SyncQueueItem {
  id: string;
  table: string;
  operation: "insert" | "update" | "delete";
  data: Record<string, unknown>;
  created_at: string;
}

interface SwarmCastDB extends DBSchema {
  apiaries: {
    key: string;
    value: Apiary;
    indexes: { "by-user": string };
  };
  hives: {
    key: string;
    value: Hive;
    indexes: { "by-apiary": string };
  };
  inspections: {
    key: string;
    value: Inspection;
    indexes: { "by-hive": string; "by-date": string };
  };
  sync_queue: {
    key: string;
    value: SyncQueueItem;
    indexes: { "by-created": string };
  };
}

let dbInstance: IDBPDatabase<SwarmCastDB> | null = null;

export async function getDB(): Promise<IDBPDatabase<SwarmCastDB>> {
  if (dbInstance) return dbInstance;

  dbInstance = await openDB<SwarmCastDB>("swarmcast", 1, {
    upgrade(db) {
      const apiaryStore = db.createObjectStore("apiaries", { keyPath: "id" });
      apiaryStore.createIndex("by-user", "user_id");

      const hiveStore = db.createObjectStore("hives", { keyPath: "id" });
      hiveStore.createIndex("by-apiary", "apiary_id");

      const inspectionStore = db.createObjectStore("inspections", { keyPath: "id" });
      inspectionStore.createIndex("by-hive", "hive_id");
      inspectionStore.createIndex("by-date", "inspected_at");

      const syncStore = db.createObjectStore("sync_queue", { keyPath: "id" });
      syncStore.createIndex("by-created", "created_at");
    },
  });

  return dbInstance;
}
