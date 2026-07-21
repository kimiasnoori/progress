import { useRef, useState } from "react";
import { ChevronLeft, Camera, Bell, Calendar, ArrowLeftRight, SlidersHorizontal, Plus, Trash2, X, Image as ImageIcon } from "lucide-react";
import {
  SF, EMERALD, EMERALD_DARK, EMERALD_BG, EMERALD_MID,
  GRAY_1, GRAY_2, GRAY_3, GRAY_4, GRAY_5, GRAY_6, WHITE,
  StatusBar, HomeIndicator, getCategory,
} from "../components/shared";
import { Project, Entry } from "../lib/types";
import { compressImage, dayLabel, formatDate, formatRelative, genId } from "../lib/utils";

const REMINDER_OPTIONS: Array<Project["reminder"]> = ["Weekly", "Monthly", "Custom"];

export default function ScreenDetail({
  project,
  onBack,
  onUpdate,
  onDelete,
}: {
  project: Project;
  onBack: () => void;
  onUpdate: (project: Project) => void;
  onDelete: () => void;
}) {
  const cat = getCategory(project.category);
  const [menuOpen, setMenuOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  function setReminder(reminder: Project["reminder"]) {
    onUpdate({ ...project, reminder });
  }

  async function handleAddPhoto(file: File | null) {
    if (!file) return;
    setError("");
    setBusy(true);
    try {
      const dataUrl = await compressImage(file);
      const nowISO = new Date().toISOString();
      const newEntry: Entry = {
        id: genId(),
        dateISO: nowISO,
        label: dayLabel(project.createdAtISO, nowISO),
        photo: dataUrl,
      };
      onUpdate({ ...project, entries: [newEntry, ...project.entries] });
    } catch {
      setError("عکس بارگذاری نشد، دوباره امتحان کن");
    } finally {
      setBusy(false);
    }
  }

  function handleDelete() {
    setMenuOpen(false);
    if (window.confirm(`پروژه‌ی «${project.title}» حذف بشه؟ این کار قابل بازگشت نیست.`)) {
      onDelete();
    }
  }

  const cover = project.entries[0];
  const oldest = project.entries[project.entries.length - 1];

  return (
    <div className="flex flex-col h-full relative" style={{ background: WHITE }}>
      {/* Hero */}
      <div className="relative flex-shrink-0" style={{ height: "300px", background: cat.gradient, overflow: "hidden" }}>
        <StatusBar light />

        {cover ? (
          <img src={cover.photo} alt={project.title} className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <>
            <div className="absolute inset-0 opacity-15" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.7) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
            <div className="absolute inset-0 flex items-center justify-center" style={{ paddingTop: "40px" }}>
              <span style={{ fontSize: "72px", filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.15))" }}>{cat.emoji}</span>
            </div>
          </>
        )}

        <div className="absolute top-14 left-4 right-4 flex items-center justify-between">
          <button onClick={onBack} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(8px)" }}>
            <ChevronLeft size={20} color={GRAY_2} />
          </button>
          <div className="flex gap-2 relative">
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(8px)" }}
            >
              <SlidersHorizontal size={16} color={GRAY_2} />
            </button>
            {menuOpen && (
              <div
                className="absolute top-11 right-0 rounded-2xl overflow-hidden z-20"
                style={{ background: WHITE, boxShadow: "0 8px 24px rgba(0,0,0,0.15)", minWidth: "160px", border: `1px solid ${GRAY_5}` }}
              >
                <button onClick={handleDelete} className="w-full flex items-center gap-2 px-4 py-3">
                  <Trash2 size={15} color="#EF4444" />
                  <span style={{ fontFamily: SF, fontSize: "14px", fontWeight: 500, color: "#EF4444" }}>Delete Project</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 px-5 pt-5 pb-0 rounded-t-3xl" style={{ background: WHITE }}>
          <div className="flex items-start justify-between">
            <div>
              <h2 style={{ fontFamily: SF, fontSize: "26px", fontWeight: 700, color: GRAY_1, letterSpacing: "-0.3px" }}>{project.title}</h2>
              <div className="flex items-center gap-3 mt-1">
                <span className="flex items-center gap-1">
                  <Camera size={13} color={GRAY_4} />
                  <span style={{ fontFamily: SF, fontSize: "13px", color: GRAY_4 }}>{project.entries.length} photos</span>
                </span>
                <span style={{ color: GRAY_5 }}>•</span>
                <span style={{ fontFamily: SF, fontSize: "13px", color: GRAY_4 }}>
                  {cover ? `Updated ${formatRelative(cover.dateISO)}` : "No photos yet"}
                </span>
              </div>
            </div>

            <button
              onClick={() => project.entries.length >= 2 && setCompareOpen(true)}
              disabled={project.entries.length < 2}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full"
              style={{
                background: EMERALD_BG,
                border: `1px solid ${EMERALD_MID}`,
                opacity: project.entries.length < 2 ? 0.5 : 1,
              }}
            >
              <ArrowLeftRight size={13} color={EMERALD_DARK} />
              <span style={{ fontFamily: SF, fontSize: "13px", fontWeight: 600, color: EMERALD_DARK }}>Compare</span>
            </button>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none" }} onClick={() => menuOpen && setMenuOpen(false)}>
        <div className="px-5 pt-4 pb-32">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Bell size={15} color={GRAY_3} />
              <span style={{ fontFamily: SF, fontSize: "13px", fontWeight: 600, color: GRAY_3, textTransform: "uppercase", letterSpacing: "0.04em" }}>Reminder</span>
            </div>
            <div className="flex gap-2">
              {REMINDER_OPTIONS.map((opt) => {
                const active = project.reminder === opt;
                return (
                  <button
                    key={opt}
                    onClick={() => setReminder(opt)}
                    className="flex-1 py-2.5 rounded-2xl transition-all"
                    style={{ background: active ? EMERALD : GRAY_6, boxShadow: active ? `0 4px 12px ${EMERALD}40` : "none" }}
                  >
                    <span style={{ fontFamily: SF, fontSize: "14px", fontWeight: active ? 600 : 400, color: active ? WHITE : GRAY_3 }}>{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <span style={{ fontFamily: SF, fontSize: "13px", fontWeight: 600, color: GRAY_3, textTransform: "uppercase", letterSpacing: "0.04em" }}>
              Timeline — {project.entries.length} entries
            </span>
          </div>

          {project.entries.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-10">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: GRAY_6 }}>
                <ImageIcon size={24} color={GRAY_4} />
              </div>
              <p style={{ fontFamily: SF, fontSize: "14px", color: GRAY_4, textAlign: "center" }}>
                هنوز عکسی ثبت نشده. با دکمه پایین اولین عکس رو اضافه کن.
              </p>
            </div>
          ) : (
            <div className="relative">
              <div className="absolute" style={{ top: "20px", bottom: "20px", left: "19px", width: "2px", background: GRAY_5 }} />
              <div className="flex flex-col gap-5">
                {project.entries.map((entry, idx) => (
                  <div key={entry.id} className="flex gap-4 items-start relative">
                    <div
                      className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center z-10"
                      style={{
                        background: idx === 0 ? cat.accent : WHITE,
                        border: `2px solid ${cat.accent}`,
                        boxShadow: idx === 0 ? `0 0 0 4px ${cat.accent}30` : "none",
                      }}
                    >
                      {idx === 0 ? (
                        <span style={{ fontFamily: SF, fontSize: "10px", fontWeight: 700, color: WHITE }}>NOW</span>
                      ) : (
                        <div className="w-3 h-3 rounded-full" style={{ background: cat.accent }} />
                      )}
                    </div>

                    <div
                      className="flex-1 rounded-2xl overflow-hidden"
                      style={{
                        background: WHITE,
                        border: `1px solid ${idx === 0 ? cat.accent + "60" : GRAY_5}`,
                        boxShadow: idx === 0 ? `0 2px 8px ${cat.accent}25, 0 6px 20px rgba(0,0,0,0.06)` : "0 1px 3px rgba(0,0,0,0.04)",
                      }}
                    >
                      <div className="w-full relative" style={{ height: "180px" }}>
                        <img src={entry.photo} alt={entry.label} className="w-full h-full object-cover" />
                        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(8px)" }}>
                          <span style={{ fontFamily: SF, fontSize: "12px", fontWeight: 700, color: GRAY_1 }}>{entry.label}</span>
                        </div>
                      </div>
                      <div className="px-3.5 py-3">
                        <div className="flex items-center gap-1.5">
                          <Calendar size={13} color={GRAY_4} />
                          <span style={{ fontFamily: SF, fontSize: "13px", color: GRAY_4 }}>{formatDate(entry.dateISO)}</span>
                        </div>
                        {entry.note && (
                          <p style={{ fontFamily: SF, fontSize: "14px", color: GRAY_2, marginTop: "6px", lineHeight: 1.5 }}>{entry.note}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div style={{ height: "12px" }} />
        </div>
      </div>

      {/* Hidden file inputs */}
      <input ref={galleryInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleAddPhoto(e.target.files?.[0] ?? null)} />
      <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => handleAddPhoto(e.target.files?.[0] ?? null)} />

      {/* Bottom CTA */}
      <div className="absolute bottom-0 left-0 right-0 px-5 pb-8 pt-3 flex-shrink-0" style={{ background: "linear-gradient(to top, rgba(255,255,255,1) 70%, transparent)" }}>
        {error && (
          <p style={{ fontFamily: SF, fontSize: "12px", color: "#EF4444", marginBottom: "6px", textAlign: "center" }}>{error}</p>
        )}
        <button
          onClick={() => cameraInputRef.current?.click()}
          disabled={busy}
          className="w-full h-14 rounded-2xl flex items-center justify-center gap-2.5 transition-transform active:scale-[0.98]"
          style={{ background: EMERALD, boxShadow: `0 6px 20px ${EMERALD}50`, opacity: busy ? 0.7 : 1 }}
        >
          <Camera size={20} color="white" strokeWidth={2} />
          <span style={{ fontFamily: SF, fontSize: "17px", fontWeight: 600, color: WHITE }}>
            {busy ? "در حال بارگذاری…" : "Take New Photo"}
          </span>
        </button>
        <button onClick={() => galleryInputRef.current?.click()} className="w-full mt-2 py-2 flex items-center justify-center">
          <span style={{ fontFamily: SF, fontSize: "13px", fontWeight: 500, color: GRAY_4 }}>یا انتخاب از گالری</span>
        </button>
      </div>

      {/* Compare modal */}
      {compareOpen && oldest && cover && (
        <div className="absolute inset-0 z-30 flex flex-col" style={{ background: "rgba(0,0,0,0.92)" }}>
          <div className="flex items-center justify-between px-5" style={{ paddingTop: "54px" }}>
            <span style={{ fontFamily: SF, fontSize: "16px", fontWeight: 600, color: WHITE }}>Compare</span>
            <button onClick={() => setCompareOpen(false)} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.15)" }}>
              <X size={18} color="white" />
            </button>
          </div>
          <div className="flex-1 flex flex-col gap-3 px-5 py-5 justify-center">
            {[oldest, cover].map((entry, i) => (
              <div key={entry.id} className="flex-1 rounded-2xl overflow-hidden relative" style={{ maxHeight: "45%" }}>
                <img src={entry.photo} alt={entry.label} className="w-full h-full object-cover" style={{ maxHeight: "320px" }} />
                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full" style={{ background: "rgba(0,0,0,0.55)" }}>
                  <span style={{ fontFamily: SF, fontSize: "12px", fontWeight: 600, color: WHITE }}>
                    {i === 0 ? `Then — ${entry.label}` : `Now — ${entry.label}`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
