export type ThreatType = "mite" | "disease" | "pesticide" | "colony_loss";

export type ThreatSeverity = "clear" | "elevated" | "high" | "critical";

export interface ThreatReport {
  id: string;
  region_id: string;
  report_date: string;
  threat_type: ThreatType;
  severity: ThreatSeverity;
  source_count: number;
  data_json: Record<string, unknown>;
  created_at: string;
}

export interface SwarmAlert {
  id: string;
  user_id: string;
  lat: number;
  lng: number;
  status: "reported" | "claimed" | "captured" | "gone";
  notes: string | null;
  created_at: string;
}
