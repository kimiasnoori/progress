import { Project, Session } from "./types";

const SESSION_KEY = "progress:session";
const PROJECTS_KEY_PREFIX = "progress:projects:"; // per-phone-number storage

// ─── Session ────────────────────────────────────────────────────────────────

export function getSession(): Session | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Session;
  } catch {
    return null;
  }
}

export function setSession(session: Session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

// ─── Projects (namespaced per logged-in phone number) ────────────────────────

function projectsKey(phone: string) {
  return `${PROJECTS_KEY_PREFIX}${phone}`;
}

export function getProjects(phone: string): Project[] {
  try {
    const raw = localStorage.getItem(projectsKey(phone));
    if (!raw) return [];
    return JSON.parse(raw) as Project[];
  } catch {
    return [];
  }
}

export function saveProjects(phone: string, projects: Project[]) {
  try {
    localStorage.setItem(projectsKey(phone), JSON.stringify(projects));
  } catch (e) {
    console.error("Failed to save projects (storage may be full)", e);
    throw e;
  }
}
