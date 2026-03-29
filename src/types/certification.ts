export type CertProgram = "eas" | "osba";

export type EasLevel = "certified" | "journeyman" | "master" | "master_craftsman";

export type OsbaLevel = "beginner" | "journeyman" | "master";

export interface CertProgress {
  id: string;
  user_id: string;
  program: CertProgram;
  current_level: string | null;
  target_level: string;
  requirements_json: CertRequirement[];
  created_at: string;
  updated_at: string;
}

export interface CertRequirement {
  id: string;
  name: string;
  description: string;
  completed: boolean;
  completed_at: string | null;
}

export interface Convention {
  id: string;
  org: string;
  year: number;
  city: string;
  state: string;
  start_date: string;
  end_date: string;
  registration_url: string | null;
  exams_offered: string[];
}
