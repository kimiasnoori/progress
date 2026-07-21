import { useState } from "react";
import { Phone, Lock, Eye, EyeOff, Camera } from "lucide-react";
import { SF, EMERALD, EMERALD_DARK, EMERALD_BG, GRAY_1, GRAY_2, GRAY_3, GRAY_4, GRAY_5, GRAY_6, WHITE, StatusBar, HomeIndicator } from "../components/shared";
import { isValidPhone } from "../lib/utils";

const FIXED_PASSWORD = "123456";

export default function Login({ onLogin }: { onLogin: (phone: string) => void }) {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!isValidPhone(phone)) {
      setError("شماره تلفن معتبر نیست");
      return;
    }
    if (password !== FIXED_PASSWORD) {
      setError("رمز عبور اشتباه است");
      return;
    }

    setLoading(true);
    // Simulate a brief auth check
    setTimeout(() => {
      onLogin(phone.replace(/[^\d]/g, ""));
    }, 350);
  }

  return (
    <div className="flex flex-col h-full" style={{ background: WHITE }}>
      <StatusBar />

      <div className="flex-1 overflow-y-auto px-6 flex flex-col" style={{ scrollbarWidth: "none" }}>
        {/* Logo / brand */}
        <div className="flex flex-col items-center" style={{ marginTop: "48px", marginBottom: "36px" }}>
          <div
            className="w-20 h-20 rounded-3xl flex items-center justify-center"
            style={{ background: EMERALD_BG, boxShadow: `0 8px 24px ${EMERALD}30` }}
          >
            <Camera size={34} color={EMERALD} strokeWidth={2} />
          </div>
          <h1 style={{ fontFamily: SF, fontSize: "28px", fontWeight: 700, color: GRAY_1, marginTop: "16px", letterSpacing: "-0.5px" }}>
            Progress
          </h1>
          <p style={{ fontFamily: SF, fontSize: "14px", color: GRAY_3, marginTop: "4px" }}>
            روند پیشرفت پروژه‌هات رو با عکس ثبت کن
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col" dir="rtl">
          {/* Phone field */}
          <div className="mb-4">
            <label style={{ fontFamily: SF, fontSize: "13px", fontWeight: 600, color: GRAY_3 }}>
              شماره تلفن
            </label>
            <div
              className="flex items-center gap-2.5 px-4 mt-2 rounded-2xl"
              style={{
                height: "52px",
                background: GRAY_6,
                border: phone ? `1.5px solid ${EMERALD}` : "1.5px solid transparent",
                boxShadow: phone ? `0 0 0 4px ${EMERALD}18` : "none",
                transition: "border-color 0.2s, box-shadow 0.2s",
              }}
            >
              <Phone size={17} color={GRAY_4} />
              <input
                type="tel"
                inputMode="numeric"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0912 345 6789"
                className="flex-1 bg-transparent outline-none text-base text-left"
                style={{ fontFamily: SF, color: GRAY_1 }}
              />
            </div>
          </div>

          {/* Password field */}
          <div className="mb-2">
            <label style={{ fontFamily: SF, fontSize: "13px", fontWeight: 600, color: GRAY_3 }}>
              رمز عبور
            </label>
            <div
              className="flex items-center gap-2.5 px-4 mt-2 rounded-2xl"
              style={{
                height: "52px",
                background: GRAY_6,
                border: password ? `1.5px solid ${EMERALD}` : "1.5px solid transparent",
                boxShadow: password ? `0 0 0 4px ${EMERALD}18` : "none",
                transition: "border-color 0.2s, box-shadow 0.2s",
              }}
            >
              <Lock size={17} color={GRAY_4} />
              <input
                type={showPassword ? "text" : "password"}
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="flex-1 bg-transparent outline-none text-base text-left"
                style={{ fontFamily: SF, color: GRAY_1 }}
              />
              <button type="button" onClick={() => setShowPassword((s) => !s)}>
                {showPassword ? <EyeOff size={17} color={GRAY_4} /> : <Eye size={17} color={GRAY_4} />}
              </button>
            </div>
            <p style={{ fontFamily: SF, fontSize: "12px", color: GRAY_4, marginTop: "6px" }}>
              نسخه MVP — رمز عبور ثابت: 123456
            </p>
          </div>

          {error && (
            <p style={{ fontFamily: SF, fontSize: "13px", color: "#EF4444", marginTop: "6px" }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-14 rounded-2xl flex items-center justify-center mt-6 transition-transform active:scale-[0.98]"
            style={{
              background: EMERALD,
              boxShadow: `0 6px 20px ${EMERALD}40`,
              opacity: loading ? 0.7 : 1,
            }}
          >
            <span style={{ fontFamily: SF, fontSize: "17px", fontWeight: 600, color: WHITE }}>
              {loading ? "در حال ورود…" : "ورود"}
            </span>
          </button>
        </form>
      </div>
      <div className="px-6">
        <HomeIndicator />
      </div>
    </div>
  );
}
