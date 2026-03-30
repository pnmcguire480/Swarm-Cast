"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { putApiary, putHive } from "@/lib/offline/store";
import { createClient } from "@/lib/supabase/client";
import type { HiveType } from "@/types";
import { useRouter } from "next/navigation";
import { useState } from "react";

const US_STATES = [
  { value: "", label: "Select state" },
  { value: "OH", label: "Ohio" },
  { value: "PA", label: "Pennsylvania" },
  { value: "WV", label: "West Virginia" },
  { value: "IN", label: "Indiana" },
  { value: "KY", label: "Kentucky" },
  { value: "MI", label: "Michigan" },
  { value: "NY", label: "New York" },
  { value: "VA", label: "Virginia" },
  { value: "TN", label: "Tennessee" },
  { value: "NC", label: "North Carolina" },
];

const HIVE_TYPES: { value: HiveType; label: string }[] = [
  { value: "langstroth", label: "Langstroth" },
  { value: "top_bar", label: "Top Bar" },
  { value: "warre", label: "Warré" },
  { value: "horizontal", label: "Horizontal" },
  { value: "other", label: "Other" },
];

interface HiveEntry {
  key: string;
  name: string;
  type: HiveType;
}

export default function OnboardingPage() {
  const router = useRouter();
  const supabase = createClient();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Step 1: Profile
  const [name, setName] = useState("");
  const [county, setCounty] = useState("");
  const [state, setState] = useState("");

  // Step 2: Apiary
  const [apiaryName, setApiaryName] = useState("");

  // Step 3: Hives
  const [hives, setHives] = useState<HiveEntry[]>([
    { key: crypto.randomUUID(), name: "Hive 1", type: "langstroth" },
  ]);

  function addHive() {
    setHives([
      ...hives,
      { key: crypto.randomUUID(), name: `Hive ${hives.length + 1}`, type: "langstroth" },
    ]);
  }

  function updateHive(index: number, field: keyof HiveEntry, value: string) {
    const updated = [...hives];
    updated[index] = { ...updated[index], [field]: value };
    setHives(updated);
  }

  function removeHive(index: number) {
    if (hives.length <= 1) return;
    setHives(hives.filter((_, i) => i !== index));
  }

  async function handleFinish() {
    setLoading(true);

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      // Update user profile
      await supabase.from("users").upsert({
        id: user.id,
        email: user.email,
        name,
        county: county || null,
        state: state || null,
      });

      // Create apiary
      const apiaryId = crypto.randomUUID();
      const apiary = {
        id: apiaryId,
        user_id: user.id,
        name: apiaryName || "My Apiary",
        lat: null,
        lng: null,
        county: county || null,
        state: state || null,
        status: "active" as const,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      // Write to Supabase first, fall back to offline
      const { error: apiaryError } = await supabase.from("apiaries").insert(apiary);
      if (apiaryError) {
        await putApiary(apiary);
      }

      // Create hives
      for (const hiveEntry of hives) {
        const hive = {
          id: crypto.randomUUID(),
          apiary_id: apiaryId,
          name: hiveEntry.name,
          type: hiveEntry.type,
          status: "active" as const,
          queen_year: null,
          queen_source: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };

        const { error: hiveError } = await supabase.from("hives").insert(hive);
        if (hiveError) {
          await putHive(hive);
        }
      }

      router.push("/");
    } catch {
      // If everything fails, still redirect — data is queued offline
      router.push("/");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm">
        {/* Progress indicator */}
        <div className="mb-8 flex items-center gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 flex-1 rounded-full transition-colors ${
                s <= step ? "bg-amber-600" : "bg-stone-200"
              }`}
            />
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-stone-900">Welcome to SwarmCast</h1>
              <p className="mt-1 text-stone-600">Let&apos;s get you set up in under 2 minutes.</p>
            </div>

            <Input
              label="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Pat McGuire"
              required
            />

            <Input
              label="County"
              value={county}
              onChange={(e) => setCounty(e.target.value)}
              placeholder="Jefferson"
            />

            <Select
              label="State"
              value={state}
              onChange={(e) => setState(e.target.value)}
              options={US_STATES}
            />

            <Button className="w-full" onClick={() => setStep(2)} disabled={!name}>
              Next
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-stone-900">Your first apiary</h1>
              <p className="mt-1 text-stone-600">Where do you keep your bees?</p>
            </div>

            <Input
              label="Apiary name"
              value={apiaryName}
              onChange={(e) => setApiaryName(e.target.value)}
              placeholder="Backyard apiary"
              required
            />

            <div className="flex gap-3">
              <Button variant="secondary" className="flex-1" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button className="flex-1" onClick={() => setStep(3)} disabled={!apiaryName}>
                Next
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-stone-900">Add your hives</h1>
              <p className="mt-1 text-stone-600">You can always add more later.</p>
            </div>

            <div className="space-y-4">
              {hives.map((hive, i) => (
                <div key={hive.key} className="flex items-end gap-2">
                  <div className="flex-1">
                    <Input
                      label={`Hive ${i + 1} name`}
                      value={hive.name}
                      onChange={(e) => updateHive(i, "name", e.target.value)}
                    />
                  </div>
                  <div className="flex-1">
                    <Select
                      label="Type"
                      value={hive.type}
                      onChange={(e) => updateHive(i, "type", e.target.value)}
                      options={HIVE_TYPES}
                    />
                  </div>
                  {hives.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeHive(i)}
                      className="touch-target mb-0.5 rounded-lg px-2 py-3 text-stone-400 hover:text-red-600"
                      aria-label={`Remove hive ${i + 1}`}
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>

            <Button variant="ghost" className="w-full" onClick={addHive}>
              + Add another hive
            </Button>

            <div className="flex gap-3">
              <Button variant="secondary" className="flex-1" onClick={() => setStep(2)}>
                Back
              </Button>
              <Button className="flex-1" onClick={handleFinish} loading={loading}>
                {loading ? "Setting up..." : "Start inspecting"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
