import { ShieldAlert } from "lucide-react";

export default function PrivacyNotice({
  title = "Prototype & Privacy Notice",
  message = "This interface uses fictional sample data only. No real personal information is displayed, and no donor, hospital, or emergency service is contacted.",
  variant = "neutral",
}) {
  const styles =
    variant === "warning"
      ? "border-[#E9CFA7] bg-[#FEF6EA] text-[#7D4B0C]"
      : "border-[#E7E2DE] bg-white text-[#52525B]";

  return (
    <div
      role="note"
      className={`rounded-lg border px-4 py-3.5 text-sm leading-relaxed ${styles}`}
    >
      <div className="flex items-start gap-2.5">
        <ShieldAlert
          className={`mt-0.5 h-4 w-4 shrink-0 ${
            variant === "warning" ? "text-[#A76512]" : "text-[#287A52]"
          }`}
          aria-hidden="true"
        />
        <div>
          <p className="font-semibold text-[#202124]">{title}</p>
          <p className="mt-0.5">{message}</p>
        </div>
      </div>
    </div>
  );
}
