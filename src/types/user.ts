export type UserRole = "beekeeper" | "researcher" | "club_officer" | "admin";

export interface User {
  id: string;
  email: string;
  name: string | null;
  county: string | null;
  state: string | null;
  role: UserRole;
  data_consent: boolean;
  created_at: string;
  updated_at: string;
}
