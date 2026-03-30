"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { putApiary } from "@/lib/offline/store";
import { createClient } from "@/lib/supabase/client";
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

export default function NewApiaryPage() {
  const router = useRouter();
  const supabase = createClient();

  const [name, setName] = useState("");
  const [county, setCounty] = useState("");
  const [state, setState] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name) return;
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const apiary = {
      id: crypto.randomUUID(),
      user_id: user.id,
      name,
      lat: null,
      lng: null,
      county: county || null,
      state: state || null,
      status: "active" as const,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const { error } = await supabase.from("apiaries").insert(apiary);
    if (error) {
      await putApiary(apiary);
    }

    router.push(`/hives/${apiary.id}`);
  }

  return (
    <div className="p-6 pb-24">
      <h1 className="mb-6 text-2xl font-bold text-stone-900">New apiary</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Apiary name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="North yard"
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

        <div className="flex gap-3 pt-2">
          <Button
            variant="secondary"
            className="flex-1"
            type="button"
            onClick={() => router.back()}
          >
            Cancel
          </Button>
          <Button className="flex-1" type="submit" loading={loading} disabled={!name}>
            Create apiary
          </Button>
        </div>
      </form>
    </div>
  );
}
