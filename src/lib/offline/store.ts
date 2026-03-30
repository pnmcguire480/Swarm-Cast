import type { Apiary, Hive } from "@/types";
import type { Inspection } from "@/types/inspection";
import { type SyncQueueItem, getDB } from "./db";

function queueItem(
  table: string,
  operation: SyncQueueItem["operation"],
  data: Record<string, unknown>,
): SyncQueueItem {
  return {
    id: crypto.randomUUID(),
    table,
    operation,
    data,
    created_at: new Date().toISOString(),
  };
}

// --- Apiaries ---

export async function getApiaries(userId: string): Promise<Apiary[]> {
  const db = await getDB();
  return db.getAllFromIndex("apiaries", "by-user", userId);
}

export async function putApiary(apiary: Apiary): Promise<void> {
  const db = await getDB();
  await db.put("apiaries", apiary);
  await db.put(
    "sync_queue",
    queueItem("apiaries", "insert", apiary as unknown as Record<string, unknown>),
  );
}

export async function deleteApiary(id: string): Promise<void> {
  const db = await getDB();
  await db.delete("apiaries", id);
  await db.put("sync_queue", queueItem("apiaries", "delete", { id }));
}

// --- Hives ---

export async function getHivesByApiary(apiaryId: string): Promise<Hive[]> {
  const db = await getDB();
  return db.getAllFromIndex("hives", "by-apiary", apiaryId);
}

export async function putHive(hive: Hive): Promise<void> {
  const db = await getDB();
  await db.put("hives", hive);
  await db.put(
    "sync_queue",
    queueItem("hives", "insert", hive as unknown as Record<string, unknown>),
  );
}

export async function deleteHive(id: string): Promise<void> {
  const db = await getDB();
  await db.delete("hives", id);
  await db.put("sync_queue", queueItem("hives", "delete", { id }));
}

// --- Inspections ---

export async function getInspectionsByHive(hiveId: string): Promise<Inspection[]> {
  const db = await getDB();
  return db.getAllFromIndex("inspections", "by-hive", hiveId);
}

export async function putInspection(inspection: Inspection): Promise<void> {
  const db = await getDB();
  await db.put("inspections", inspection);
  await db.put(
    "sync_queue",
    queueItem("inspections", "insert", inspection as unknown as Record<string, unknown>),
  );
}

// --- Sync Queue ---

export async function getPendingSyncItems(): Promise<SyncQueueItem[]> {
  const db = await getDB();
  return db.getAllFromIndex("sync_queue", "by-created");
}

export async function removeSyncItem(id: string): Promise<void> {
  const db = await getDB();
  await db.delete("sync_queue", id);
}

export async function getPendingCount(): Promise<number> {
  const db = await getDB();
  return db.count("sync_queue");
}
