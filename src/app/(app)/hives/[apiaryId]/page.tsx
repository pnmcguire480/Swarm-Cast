"use client";

import { Button } from "@/components/ui/Button";
import { Card, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { createClient } from "@/lib/supabase/client";
import type { Apiary, Hive, HiveType } from "@/types";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const HIVE_TYPES: { value: HiveType; label: string }[] = [
  { value: "langstroth", label: "Langstroth" },
  { value: "top_bar", label: "Top Bar" },
  { value: "warre", label: "Warré" },
  { value: "horizontal", label: "Horizontal" },
  { value: "other", label: "Other" },
];

export default function ApiaryDetailPage() {
  const params = useParams();
  const router = useRouter();
  const apiaryId = params.apiaryId as string;

  const [apiary, setApiary] = useState<Apiary | null>(null);
  const [hives, setHives] = useState<Hive[]>([]);
  const [loading, setLoading] = useState(true);

  // New hive form
  const [showAddHive, setShowAddHive] = useState(false);
  const [newHiveName, setNewHiveName] = useState("");
  const [newHiveType, setNewHiveType] = useState<HiveType>("langstroth");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const supabase = createClient();

    async function load() {
      const { data: apiaryData } = await supabase
        .from("apiaries")
        .select("*")
        .eq("id", apiaryId)
        .single();

      const { data: hiveData } = await supabase
        .from("hives")
        .select("*")
        .eq("apiary_id", apiaryId)
        .order("name");

      setApiary(apiaryData);
      setHives(hiveData || []);
      setLoading(false);
    }

    load();
  }, [apiaryId]);

  async function handleAddHive(e: React.FormEvent) {
    e.preventDefault();
    if (!newHiveName) return;
    setSaving(true);

    const hive = {
      id: crypto.randomUUID(),
      apiary_id: apiaryId,
      name: newHiveName,
      type: newHiveType,
      status: "active" as const,
      queen_year: null,
      queen_source: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const { error } = await createClient().from("hives").insert(hive);
    if (!error) {
      setHives([...hives, hive]);
    }

    setNewHiveName("");
    setShowAddHive(false);
    setSaving(false);
  }

  async function handleDeleteHive(hiveId: string) {
    await createClient().from("hives").delete().eq("id", hiveId);
    setHives(hives.filter((h) => h.id !== hiveId));
  }

  async function handleDeleteApiary() {
    await createClient().from("apiaries").delete().eq("id", apiaryId);
    router.push("/");
  }

  if (loading) {
    return (
      <div className="p-6 pb-24">
        <div className="h-8 w-48 animate-pulse rounded bg-stone-100" />
        <div className="mt-6 space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 animate-pulse rounded-xl bg-stone-100" />
          ))}
        </div>
      </div>
    );
  }

  if (!apiary) {
    return (
      <div className="p-6 pb-24">
        <p className="text-stone-600">Apiary not found.</p>
        <Link href="/" className="mt-4 block text-amber-600 hover:underline">
          Back to dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 pb-24">
      <Link
        href="/"
        className="mb-4 inline-flex items-center gap-1 text-sm text-stone-500 hover:text-stone-700"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Dashboard
      </Link>

      <header className="mb-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-stone-900">{apiary.name}</h1>
          <button
            type="button"
            onClick={handleDeleteApiary}
            className="rounded-lg p-2 text-stone-400 hover:bg-red-50 hover:text-red-600"
            aria-label="Delete apiary"
          >
            <Trash2 size={20} />
          </button>
        </div>
        {apiary.county && (
          <p className="text-stone-500">
            {apiary.county}
            {apiary.state ? `, ${apiary.state}` : ""}
          </p>
        )}
        <p className="text-sm text-stone-500">
          {hives.length} hive{hives.length !== 1 ? "s" : ""}
        </p>
      </header>

      <div className="space-y-3">
        {hives.map((hive) => (
          <Card key={hive.id}>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{hive.name}</CardTitle>
                <p className="text-sm text-stone-500 capitalize">{hive.type.replace("_", " ")}</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={hive.status === "active" ? "safe" : "offline"}>
                  {hive.status}
                </StatusBadge>
                <button
                  type="button"
                  onClick={() => handleDeleteHive(hive.id)}
                  className="rounded-lg p-2 text-stone-400 hover:bg-red-50 hover:text-red-600"
                  aria-label={`Delete ${hive.name}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {showAddHive ? (
        <form
          onSubmit={handleAddHive}
          className="mt-4 space-y-4 rounded-xl border border-stone-200 bg-white p-4"
        >
          <Input
            label="Hive name"
            value={newHiveName}
            onChange={(e) => setNewHiveName(e.target.value)}
            placeholder="Hive 4"
            required
          />
          <Select
            label="Hive type"
            value={newHiveType}
            onChange={(e) => setNewHiveType(e.target.value as HiveType)}
            options={HIVE_TYPES}
          />
          <div className="flex gap-3">
            <Button
              variant="secondary"
              className="flex-1"
              type="button"
              onClick={() => setShowAddHive(false)}
            >
              Cancel
            </Button>
            <Button className="flex-1" type="submit" loading={saving}>
              Add hive
            </Button>
          </div>
        </form>
      ) : (
        <Button variant="secondary" className="mt-4 w-full" onClick={() => setShowAddHive(true)}>
          <Plus size={20} className="mr-2" aria-hidden="true" />
          Add hive
        </Button>
      )}
    </div>
  );
}
