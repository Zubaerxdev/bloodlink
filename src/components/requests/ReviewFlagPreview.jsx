import { AlertTriangle, CheckCircle2, ShieldCheck } from "lucide-react";

export default function ReviewFlagPreview({ reviewFlag }) {
  if (!reviewFlag) return null;

  const isWarning = reviewFlag.level === "warning";

  return (
    <div
      className={`rounded-xl border p-4 sm:p-5 ${
        isWarning
          ? "border-[#E9CFA7] bg-[#FEF6EA]"
          : "border-[#E7E2DE] bg-white"
      }`}
    >
      <div className="flex items-start gap-3">
        <span
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${
            isWarning
              ? "bg-white text-[#A76512] border border-[#E9CFA7]"
              : "bg-[#EEF7F2] text-[#287A52]"
          }`}
        >
          {isWarning ? (
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          )}
        </span>

        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold text-[#202124]">
              {reviewFlag.title}
            </h3>
            <span className="rounded border border-[#E7E2DE] bg-white px-2 py-0.5 text-[11px] font-medium text-[#71717A]">
              Sample Human-Review Concept
            </span>
          </div>
          <p className="text-sm text-[#52525B] leading-relaxed">
            {reviewFlag.description}
          </p>
          <p className="flex items-center gap-1.5 text-xs text-[#71717A]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#287A52]" aria-hidden="true" />
            <span>
              Privacy &amp; Trust rule: no AI or automated fraud decision takes place in
              this prototype.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
