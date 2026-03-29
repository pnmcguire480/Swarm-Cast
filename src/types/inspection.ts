export type MiteMethod = "sugar_shake" | "alcohol_wash" | "sticky_board" | "visual" | "other";

export type MiteAssessment = "safe" | "warning" | "treat";

export type QueenStatus =
  | "seen"
  | "not_seen"
  | "eggs_only"
  | "queen_cells"
  | "queenless"
  | "supersedure"
  | "swarm_cells";

export type Temperament = "calm" | "nervous" | "defensive" | "aggressive";

export interface BroodAssessment {
  frames: number;
  pattern: "solid" | "spotty" | "failing" | "none";
  stages: ("eggs" | "larvae" | "capped")[];
}

export interface StoresAssessment {
  honey_frames: number;
  pollen_frames: number;
  syrup_feeding: boolean;
  pollen_substitute: boolean;
}

export interface HealthAssessment {
  varroa: boolean;
  small_hive_beetle: boolean;
  wax_moth: boolean;
  nosema: boolean;
  afb: boolean;
  efb: boolean;
  chalkbrood: boolean;
  dwv: boolean;
  other: string | null;
}

export interface Inspection {
  id: string;
  hive_id: string;
  inspected_at: string;
  weather_json: WeatherData | null;
  queen_status: QueenStatus | null;
  brood_json: BroodAssessment | null;
  population: number | null;
  stores_json: StoresAssessment | null;
  temperament: Temperament | null;
  health_json: HealthAssessment | null;
  actions_json: string[] | null;
  mite_count: number | null;
  mite_method: MiteMethod | null;
  mite_percentage: number | null;
  mite_assessment: MiteAssessment | null;
  notes: string | null;
  voice_transcript: string | null;
  created_at: string;
  updated_at: string;
}

export interface InspectionPhoto {
  id: string;
  inspection_id: string;
  storage_path: string;
  ai_analysis_json: Record<string, unknown> | null;
  created_at: string;
}

export interface WeatherData {
  temperature_f: number;
  humidity_pct: number;
  wind_mph: number;
  conditions: string;
  source: string;
}
