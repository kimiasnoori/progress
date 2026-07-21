import { useState } from "react";
import { Plus, Search, Settings, FolderOpen, Home as HomeIcon, ChevronRight, Camera, X, ImageIcon } from "lucide-react";
import { SF, EMERALD, GRAY_1, GRAY_2, GRAY_3, GRAY_4, GRAY_5, GRAY_6, WHITE, StatusBar, HomeIndicator, getCategory } from "../components/shared";
import { Project } from "../lib/types";
import { formatRelative } from "../lib/utils";

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const cat = getCategory(project.category);
  const cover = project.entries[0];
  return (
    <button
      onClick={onOpen}
      className="w-full text-left rounded-2xl overflow-hidden transition-transform active:scale-[0.98]"
      style={{
        background: WHITE,
        border: `1px solid ${GRAY_5}`,
        boxShadow: "0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.06)",
      }}
    >
      <div className="w-full relative" style={{ height: "140px", background: cat.gradient }}>
        {cover ? (
          <img src={cover.photo} alt={project.title} className="w-full h-full object-cover" />
        ) : (
          <>
            <div
              className="absolute inset-0 opacity-20"
              style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px)", backgroundSize: "18px 18px" }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Camera size={28} color="rgba(255,255,255,0.6)" />
            </div>
          </>
        )}
        <div
          className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full"
          style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(8px)" }}
        >
          <span style={{ fontSize: "12px" }}>{cat.emoji}</span>
          <span style={{ fontFamily: SF, fontSize: "11px", fontWeight: 600, color: GRAY_2 }}>{cat.label}</span>
        </div>
        <div
          className="absolute bottom-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full"
          style={{ background: "rgba(0,0,0,0.35)", backdropFilter: "blur(4px)" }}
        >
          <Camera size={11} color="white" />
          <span style={{ fontFamily: SF, fontSize: "11px", fontWeight: 500, color: "white" }}>{project.entries.length}</span>
        </div>
      </div>

      <div className="px-4 py-3.5 flex items-center justify-between">
        <div>
          <p style={{ fontFamily: SF, fontSize: "16px", fontWeight: 600, color: GRAY_1, lineHeight: 1.3 }}>{project.title}</p>
          <p style={{ fontFamily: SF, fontSize: "13px", color: GRAY_4, marginTop: "2px" }}>
            {project.entries[0] ? `Updated ${formatRelative(project.entries[0].dateISO)}` : "No photos yet"}
          </p>
        </div>
        <ChevronRight size={18} color={GRAY_4} />
      </div>
    </button>
  );
}

export default function ScreenHome({
  projects,
  onNew,
  onProject,
  activeTab,
  setTab,
}: {
  projects: Project[];
  onNew: () => void;
  onProject: (id: string) => void;
  activeTab: string;
  setTab: (t: string) => void;
}) {
  const [query, setQuery] = useState("");
  const filtered = projects.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="flex flex-col h-full" style={{ background: WHITE }}>
      <StatusBar />

      <div className="flex items-center justify-between px-5 pt-3 pb-1 flex-shrink-0">
        <h1 style={{ fontFamily: SF, fontSize: "32px", fontWeight: 700, color: GRAY_1, letterSpacing: "-0.5px" }}>Progress</h1>
        <button
          onClick={onNew}
          className="w-9 h-9 rounded-full flex items-center justify-center transition-transform active:scale-90"
          style={{ background: EMERALD, boxShadow: `0 4px 14px ${EMERALD}55` }}
        >
          <Plus size={20} color="white" strokeWidth={2.5} />
        </button>
      </div>

      <div className="px-5 pt-2 pb-3 flex-shrink-0">
        <div className="flex items-center gap-2.5 px-3.5 h-11 rounded-2xl" style={{ background: GRAY_6 }}>
          <Search size={15} color={GRAY_4} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects…"
            className="flex-1 bg-transparent outline-none text-sm"
            style={{ fontFamily: SF, color: GRAY_1 }}
          />
          {query && (
            <button onClick={() => setQuery("")}>
              <X size={14} color={GRAY_4} />
            </button>
          )}
        </div>
      </div>

      <div className="px-5 pb-2 flex items-center justify-between flex-shrink-0">
        <span style={{ fontFamily: SF, fontSize: "13px", fontWeight: 600, color: GRAY_4, textTransform: "uppercase", letterSpacing: "0.04em" }}>
          {filtered.length} Project{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-4" style={{ scrollbarWidth: "none" }}>
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3" style={{ marginTop: "60px" }}>
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: GRAY_6 }}>
              <ImageIcon size={26} color={GRAY_4} />
            </div>
            <p style={{ fontFamily: SF, fontSize: "15px", fontWeight: 600, color: GRAY_2 }}>
              {projects.length === 0 ? "هنوز پروژه‌ای نداری" : "چیزی پیدا نشد"}
            </p>
            <p style={{ fontFamily: SF, fontSize: "13px", color: GRAY_4, textAlign: "center" }}>
              {projects.length === 0 ? "با دکمه + یک پروژه‌ی جدید بساز" : "عبارت دیگه‌ای رو امتحان کن"}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filtered.map((p) => (
              <ProjectCard key={p.id} project={p} onOpen={() => onProject(p.id)} />
            ))}
          </div>
        )}
        <div style={{ height: "16px" }} />
      </div>

      <button
        onClick={onNew}
        className="absolute flex items-center justify-center rounded-full transition-transform active:scale-95"
        style={{
          bottom: "84px",
          right: "20px",
          width: "56px",
          height: "56px",
          background: EMERALD,
          boxShadow: `0 4px 20px ${EMERALD}55, 0 2px 6px rgba(0,0,0,0.1)`,
        }}
      >
        <Plus size={24} color="white" strokeWidth={2.5} />
      </button>

      <div className="flex-shrink-0" style={{ borderTop: `1px solid ${GRAY_5}`, background: "rgba(255,255,255,0.94)", backdropFilter: "blur(12px)" }}>
        <div className="flex">
          {[
            { id: "home", icon: HomeIcon, label: "Home" },
            { id: "projects", icon: FolderOpen, label: "Projects" },
            { id: "settings", icon: Settings, label: "Settings" },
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
