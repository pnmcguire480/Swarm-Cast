export type HiveType = "langstroth" | "top_bar" | "warre" | "horizontal" | "other";

export type HiveStatus = "active" | "dead" | "sold" | "combined" | "inactive";

export interface Apiary {
  id: string;
  user_id: string;
  name: string;
  lat: number | null;
  lng: number | null;
  county: string | null;
  state: string | null;
  status: "active" | "inactive";
  created_at: string;
  updated_at: string;
}

export interface Hive {
  id: string;
  apiary_id: string;
  name: string;
  type: HiveType;
  status: HiveStatus;
  queen_year: number | null;
  queen_source: string | null;
  created_at: string;
  updated_at: string;
}
