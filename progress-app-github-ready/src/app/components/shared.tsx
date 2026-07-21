export const SF = "'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif";

export const EMERALD = "#22C55E";
export const EMERALD_DARK = "#16A34A";
export const EMERALD_BG = "#F0FDF4";
export const EMERALD_MID = "#86EFAC";

export const GRAY_1 = "#111827";
export const GRAY_2 = "#374151";
export const GRAY_3 = "#6B7280";
export const GRAY_4 = "#9CA3AF";
export const GRAY_5 = "#E5E5EA";
export const GRAY_6 = "#F2F2F7";
export const WHITE = "#FFFFFF";

export const CATEGORIES = [
  { id: "home", label: "Home", emoji: "🏠", gradient: "linear-gradient(135deg, #C7D2FE 0%, #A5B4FC 100%)", accent: "#818CF8" },
  { id: "plant", label: "Plant", emoji: "🌿", gradient: "linear-gradient(135deg, #BBF7D0 0%, #86EFAC 100%)", accent: "#22C55E" },
  { id: "diy", label: "DIY", emoji: "🔨", gradient: "linear-gradient(135deg, #FDE68A 0%, #FCD34D 100%)", accent: "#F59E0B" },
  { id: "fitness", label: "Fitness", emoji: "💪", gradient: "linear-gradient(135deg, #FED7AA 0%, #FDBA74 100%)", accent: "#FB923C" },
  { id: "pet", label: "Pet", emoji: "🐾", gradient: "linear-gradient(135deg, #FBCFE8 0%, #F9A8D4 100%)", accent: "#EC4899" },
  { id: "art", label: "Art", emoji: "🎨", gradient: "linear-gradient(135deg, #DDD6FE 0%, #C4B5FD 100%)", accent: "#8B5CF6" },
  { id: "other", label: "Other", emoji: "📦", gradient: "linear-gradient(135deg, #E5E7EB 0%, #D1D5DB 100%)", accent: "#6B7280" },
];

export function getCategory(id: string) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1];
}

export function StatusBar({ light = false }: { light?: boolean }) {
  const c = light ? "rgba(255,255,255,0.9)" : GRAY_1;
  return (
    <div className="flex items-center justify-between px-7 flex-shrink-0" style={{ paddingTop: "14px", paddingBottom: "6px" }}>
      <span style={{ fontFamily: SF, fontSize: "15px", fontWeight: 600, color: c }}>9:41</span>
      <div style={{ width: "126px", height: "34px", background: "#000", borderRadius: "18px", flexShrink: 0 }} />
      <div className="flex items-center gap-1.5">
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
          <rect x="0" y="8" width="3" height="4" rx="1" fill={c} />
          <rect x="4.5" y="5.5" width="3" height="6.5" rx="1" fill={c} />
          <rect x="9" y="2.5" width="3" height="9.5" rx="1" fill={c} />
          <rect x="13.5" y="0" width="3" height="12" rx="1" fill={c} />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <path d="M8 9a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" fill={c} />
          <path d="M3.5 6.5A6.5 6.5 0 0 1 8 4.5a6.5 6.5 0 0 1 4.5 2" stroke={c} strokeWidth="1.4" strokeLinecap="round" fill="none" />
          <path d="M1 4A9.5 9.5 0 0 1 8 1a9.5 9.5 0 0 1 7 3" stroke={c} strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
          <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke={c} strokeOpacity="0.4" />
          <rect x="2" y="2" width="16" height="8" rx="2" fill={c} />
          <path d="M23 4v4a2 2 0 0 0 0-4z" fill={c} fillOpacity="0.4" />
        </svg>
      </div>
    </div>
  );
}

export function HomeIndicator() {
  return (
    <div className="flex justify-center pb-2 pt-1 flex-shrink-0">
      <div style={{ width: "134px", height: "5px", background: GRAY_1, borderRadius: "3px", opacity: 0.2 }} />
    </div>
  );
}
