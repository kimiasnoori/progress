import { Home as HomeIcon, FolderOpen, Settings as SettingsIcon, Phone, LogOut, Info } from "lucide-react";
import { SF, EMERALD, GRAY_1, GRAY_2, GRAY_3, GRAY_4, GRAY_5, GRAY_6, WHITE, StatusBar, HomeIndicator, EMERALD_BG } from "../components/shared";

export default function ScreenSettings({
  phone,
  projectCount,
  activeTab,
  setTab,
  onLogout,
}: {
  phone: string;
  projectCount: number;
  activeTab: string;
  setTab: (t: string) => void;
  onLogout: () => void;
}) {
  function handleLogout() {
    if (window.confirm("از حساب خارج بشی؟")) {
      onLogout();
    }
  }

  return (
    <div className="flex flex-col h-full" style={{ background: WHITE }}>
      <StatusBar />

      <div className="px-5 pt-3 pb-1 flex-shrink-0">
        <h1 style={{ fontFamily: SF, fontSize: "32px", fontWeight: 700, color: GRAY_1, letterSpacing: "-0.5px" }}>Settings</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pt-5" style={{ scrollbarWidth: "none" }}>
        {/* Profile card */}
        <div className="flex items-center gap-3 p-4 rounded-2xl mb-6" style={{ background: GRAY_6 }}>
          <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: EMERALD_BG }}>
            <Phone size={20} color={EMERALD} />
          </div>
          <div>
            <p style={{ fontFamily: SF, fontSize: "16px", fontWeight: 600, color: GRAY_1, direction: "ltr", textAlign: "left" }}>{phone}</p>
            <p style={{ fontFamily: SF, fontSize: "13px", color: GRAY_4, marginTop: "2px" }}>{projectCount} پروژه فعال</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 p-3.5 rounded-2xl mb-6" style={{ background: EMERALD_BG }}>
          <Info size={16} color={EMERALD} className="flex-shrink-0" />
          <p style={{ fontFamily: SF, fontSize: "12.5px", color: GRAY_2, lineHeight: 1.5 }}>
            این نسخه‌ی MVP هست. داده‌ها فقط روی همین مرورگر ذخیره میشن.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 h-14 rounded-2xl transition-transform active:scale-[0.98]"
          style={{ background: "#FEF2F2", border: "1px solid #FECACA" }}
        >
          <LogOut size={18} color="#EF4444" />
          <span style={{ fontFamily: SF, fontSize: "15px", fontWeight: 600, color: "#EF4444" }}>خروج از حساب</span>
        </button>

        <div style={{ height: "24px" }} />
      </div>

      <div className="flex-shrink-0" style={{ borderTop: `1px solid ${GRAY_5}`, background: "rgba(255,255,255,0.94)", backdropFilter: "blur(12px)" }}>
        <div className="flex">
          {[
            { id: "home", icon: HomeIcon, label: "Home" },
            { id: "projects", icon: FolderOpen, label: "Projects" },
            { id: "settings", icon: SettingsIcon, label: "Settings" },
          ].map(({ id, icon: Icon, label }) => {
            const active = activeTab === id;
            return (
              <button key={id} onClick={() => setTab(id)} className="flex-1 flex flex-col items-center gap-1 py-2.5">
                <Icon size={22} color={active ? EMERALD : GRAY_4} strokeWidth={active ? 2 : 1.5} />
                <span style={{ fontFamily: SF, fontSize: "10px", fontWeight: active ? 600 : 400, color: active ? EMERALD : GRAY_4 }}>{label}</span>
              </button>
            );
          })}
        </div>
        <HomeIndicator />
      </div>
    </div>
  );
}
