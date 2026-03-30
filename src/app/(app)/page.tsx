"use client";

import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { createClient } from "@/lib/supabase/client";
import type { Apiary, Hive } from "@/types";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface ApiaryWithHives extends Apiary {
  hives: Hive[];
}

export default function DashboardPage() {
  const [apiaries, setApiaries] = useState<ApiaryWithHives[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    async function loadData() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      const { data: apiaryData } = await supabase
        .from("apiaries")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (!apiaryData) {
        setLoading(false);
        return;
      }

      const withHives: ApiaryWithHives[] = await Promise.all(
        apiaryData.map(async (apiary: Apiary) => {
          const { data: hiveData } = await supabase
            .from("hives")
            .select("*")
            .eq("apiary_id", apiary.id)
            .order("name");

          return { ...apiary, hives: hiveData || [] };
        }),
      );

      setApiaries(withHives);
      setLoading(false);
    }

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="p-6 pb-24">
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="h-32 animate-pulse rounded-xl bg-stone-100" />
          ))}
        </div>
      </div>
    );
  }

  if (apiaries.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-6 pb-24">
        <h1 className="text-2xl font-bold text-stone-900">Welcome to SwarmCast</h1>
        <p className="mt-2 text-center text-stone-600">
          Every inspection is a broadcast. Every beekeeper is a sensor.
        </p>
        <Link href="/onboarding" className="mt-6">
          <Button>Get started</Button>
        </Link>
      </div>
    );
  }

  const totalHives = apiaries.reduce((sum, a) => sum + a.hives.length, 0);
  const activeHives = apiaries.reduce(
    (sum, a) => sum + a.hives.filter((h) => h.status === "active").length,
    0,
  );

  return (
    <div className="p-6 pb-24">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-stone-900">Dashboard</h1>
        <p className="text-stone-600">
          {apiaries.length} apiar{apiaries.length === 1 ? "y" : "ies"} · {activeHives}/{totalHives}{" "}
          active hives
        </p>
      </header>

      <div className="space-y-4">
        {apiaries.map((apiary) => (
          <Link key={apiary.id} href={`/hives/${apiary.id}`}>
            <Card interactive>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{apiary.name}</CardTitle>
                  <StatusBadge status={apiary.status === "active" ? "safe" : "offline"}>
                    {apiary.status}
                  </StatusBadge>
                </div>
                {apiary.county && (
                  <p className="text-sm text-stone-500">
                    {apiary.county}
                    {apiary.state ? `, ${apiary.state}` : ""}
                  </p>
                )}
              </CardHeader>

              <div className="flex flex-wrap gap-2">
                {apiary.hives.map((hive) => (
                  <span
                    key={hive.id}
                    className={`rounded-lg px-3 py-1 text-sm font-medium ${
                      hive.status === "active"
                        ? "bg-amber-50 text-amber-800"
                        : "bg-stone-100 text-stone-500"
                    }`}
                  >
                    {hive.name}
                  </span>
                ))}
              </div>
            </Card>
          </Link>
        ))}
      </div>

      <Link href="/hives/new" className="mt-6 block">
        <Button variant="secondary" className="w-full">
          <Plus size={20} className="mr-2" aria-hidden="true" />
          Add apiary
        </Button>
      </Link>
    </div>
  );
}
