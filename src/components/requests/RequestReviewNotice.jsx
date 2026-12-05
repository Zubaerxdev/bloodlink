import { AlertTriangle, CheckCircle2 } from "lucide-react";

export default function RequestReviewNotice({ units, completenessCount, totalRequired }) {
  const numericUnits = Number(units);
  const highUnitFlag = !Number.isNaN(numericUnits) && numericUnits >= 4;

  return (
    <div className="space-y-3">
      <div className="rounded-lg border border-[#E7E2DE] bg-[#FAF8F6] px-4 py-3 text-xs text-[#52525B]">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#202124]">
            <CheckCircle2 className="h-4 w-4 text-[#287A52]" aria-hidden="true" />
            Request completeness check (local preview)
          </span>
          <span className="font-semibold text-[#202124]">
            {completenessCount} / {totalRequired} required fields filled
          </span>
        </div>
      </div>

      {highUnitFlag ? (
        <div
          role="note"
          className="rounded-lg border border-[#E9CFA7] bg-[#FEF6EA] px-4 py-3 text-xs text-[#7D4B0C] leading-relaxed"
        >
          <div className="flex items-start gap-2">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-[#A76512]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-[#202124]">
                Sample human-review notice: High unit request ({numericUnits} units)
              </p>
              <p className="mt-0.5">
                In BloodLink&apos;s Privacy &amp; Trust workflow, requests of 4+ units
                are flagged for human coordinator confirmation so multi-donor
                scheduling is accurate. This never blocks your demo submission.
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
