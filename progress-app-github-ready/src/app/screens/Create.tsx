import { useRef, useState } from "react";
import { ChevronLeft, Camera, Image as ImageIcon, Check, X } from "lucide-react";
import { SF, EMERALD, EMERALD_DARK, EMERALD_BG, EMERALD_MID, GRAY_1, GRAY_2, GRAY_3, GRAY_4, GRAY_5, GRAY_6, WHITE, StatusBar, HomeIndicator, CATEGORIES } from "../components/shared";
import { compressImage, genId } from "../lib/utils";
import { Project } from "../lib/types";

export default function ScreenCreate({
  onBack,
  onCreate,
}: {
  onBack: () => void;
  onCreate: (project: Project) => void;
}) {
  const [name, setName] = useState("");
  const [selectedCat, setSelectedCat] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [step, setStep] = useState<"form" | "done">("form");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const galleryInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File | null) {
    if (!file) return;
    setError("");
    setBusy(true);
    try {
      const dataUrl = await compressImage(file);
      setPhoto(dataUrl);
    } catch {
      setError("عکس بارگذاری نشد، دوباره امتحان کن");
    } finally {
      setBusy(false);
    }
  }

  function handleCreate() {
    if (!name.trim()) return;
    const nowISO = new Date().toISOString();
    const project: Project = {
      id: genId(),
      title: name.trim(),
      category: selectedCat || "other",
      createdAtISO: nowISO,
      reminder: "Weekly",
      entries: photo
        ? [{ id: genId(), dateISO: nowISO, label: "Day 1", photo, note: undefined }]
        : [],
    };
    setStep("done");
    setTimeout(() => onCreate(project), 1000);
  }

  if (step === "done") {
    return (
      <div className="flex flex-col h-full items-center justify-center gap-4" style={{ background: WHITE }}>
        <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: EMERALD_BG }}>
          <Check size={36} color={EMERALD} strokeWidth={2.5} />
        </div>
        <p style={{ fontFamily: SF, fontSize: "22px", fontWeight: 700, color: GRAY_1 }}>Project Created!</p>
        <p style={{ fontFamily: SF, fontSize: "15px", color: GRAY_3 }}>{name}</p>
      </div>
    );
  }

  const ready = name.trim().length > 0;

  return (
    <div className="flex flex-col h-full" style={{ background: WHITE }}>
      <StatusBar />

      <div className="flex items-center px-4 py-2 flex-shrink-0">
        <button onClick={onBack} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: GRAY_6 }}>
          <ChevronLeft size={20} color={GRAY_2} />
        </button>
        <div className="flex-1 text-center">
          <span style={{ fontFamily: SF, fontSize: "17px", fontWeight: 600, color: GRAY_1 }}>Create Project</span>
        </div>
        <div className="w-9" />
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-6" style={{ scrollbarWidth: "none" }}>
        <div className="mt-4 mb-5">
          <label style={{ fontFamily: SF, fontSize: "13px", fontWeight: 600, color: GRAY_3, textTransform: "uppercase", letterSpacing: "0.04em" }}>
            Project Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Monstera Plant"
            className="w-full mt-2 px-4 h-13 rounded-2xl outline-none text-base"
            style={{
              fontFamily: SF,
              height: "52px",
              background: GRAY_6,
              color: GRAY_1,
              border: name ? `1.5px solid ${EMERALD}` : "1.5px solid transparent",
              boxShadow: name ? `0 0 0 4px ${EMERALD}18` : "none",
              transition: "border-color 0.2s, box-shadow 0.2s",
            }}
          />
        </div>

        <div className="mb-5">
          <label style={{ fontFamily: SF, fontSize: "13px", fontWeight: 600, color: GRAY_3, textTransform: "uppercase", letterSpacing: "0.04em" }}>
            Category
          </label>
          <div className="flex flex-wrap gap-2 mt-2.5">
            {CATEGORIES.map((cat) => {
              const sel = selectedCat === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCat(sel ? "" : cat.id)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-full transition-all active:scale-95"
                  style={{
                    background: sel ? EMERALD : GRAY_6,
                    border: `1.5px solid ${sel ? EMERALD : "transparent"}`,
                    boxShadow: sel ? `0 4px 12px ${EMERALD}40` : "none",
                  }}
                >
                  <span style={{ fontSize: "14px" }}>{cat.emoji}</span>
                  <span style={{ fontFamily: SF, fontSize: "14px", fontWeight: sel ? 600 : 400, color: sel ? WHITE : GRAY_2 }}>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-6">
          <label style={{ fontFamily: SF, fontSize: "13px", fontWeight: 600, color: GRAY_3, textTransform: "uppercase", letterSpacing: "0.04em" }}>
            First Photo (optional)
          </label>

          <input
            ref={galleryInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
          />

          {photo ? (
            <div className="mt-2.5 relative w-full rounded-3xl overflow-hidden" style={{ height: "180px" }}>
              <img src={photo} alt="preview" className="w-full h-full object-cover" />
              <button
                onClick={() => setPhoto(null)}
                className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: "rgba(0,0,0,0.5)" }}
              >
                <X size={16} color="white" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => galleryInputRef.current?.click()}
              className="mt-2.5 w-full rounded-3xl flex flex-col items-center justify-center gap-3"
              style={{ height: "180px", background: EMERALD_BG, border: `2px dashed ${EMERALD_MID}` }}
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: "rgba(34,197,94,0.12)" }}>
                <Camera size={26} color={EMERALD} />
              </div>
              <p style={{ fontFamily: SF, fontSize: "14px", fontWeight: 500, color: EMERALD_DARK }}>
                {busy ? "در حال بارگذاری…" : "Tap to add your first photo"}
              </p>
            </button>
          )}

          {error && (
            <p style={{ fontFamily: SF, fontSize: "12px", color: "#EF4444", marginTop: "6px" }}>{error}</p>
          )}

          <div className="flex gap-3 mt-3">
            <button
              onClick={() => cameraInputRef.current?.click()}
              className="flex-1 h-12 rounded-2xl flex items-center justify-center gap-2 transition-transform active:scale-[0.97]"
              style={{ background: EMERALD, boxShadow: `0 4px 14px ${EMERALD}44` }}
            >
              <Camera size={17} color="white" />
              <span style={{ fontFamily: SF, fontSize: "15px", fontWeight: 600, color: WHITE }}>Take Photo</span>
            </button>
            <button
              onClick={() => galleryInputRef.current?.click()}
              className="flex-1 h-12 rounded-2xl flex items-center justify-center gap-2"
              style={{ background: GRAY_6 }}
            >
              <ImageIcon size={17} color={GRAY_3} />
              <span style={{ fontFamily: SF, fontSize: "15px", fontWeight: 500, color: GRAY_2 }}>Gallery</span>
            </button>
          </div>
        </div>

        <div style={{ height: "1px", background: GRAY_5, marginBottom: "20px" }} />

        <button
          onClick={handleCreate}
          disabled={!ready}
          className="w-full h-14 rounded-2xl flex items-center justify-center transition-all active:scale-[0.98]"
          style={{
            background: ready ? EMERALD : GRAY_5,
            boxShadow: ready ? `0 6px 20px ${EMERALD}40` : "none",
            cursor: ready ? "pointer" : "not-allowed",
          }}
        >
          <span style={{ fontFamily: SF, fontSize: "17px", fontWeight: 600, color: ready ? WHITE : GRAY_4 }}>Create Project</span>
        </button>

        <div style={{ height: "20px" }} />
      </div>
      <HomeIndicator />
    </div>
  );
}
