export interface Entry {
  id: string;
  dateISO: string; // ISO date string
  label: string; // auto-generated e.g. "Day 0"
  photo: string; // base64 data URL (compressed)
  note?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  createdAtISO: string;
  reminder: "Weekly" | "Monthly" | "Custom";
  entries: Entry[]; // sorted newest first (entries[0] = latest / cover)
}

export interface Session {
  phone: string;
  loggedInAtISO: string;
}
