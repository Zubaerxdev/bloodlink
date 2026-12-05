import { CheckCircle2, CircleDot, Clock } from "lucide-react";

function getStepVisuals(status) {
  if (status === "completed") {
    return {
      icon: CheckCircle2,
      badge: "Completed (sample)",
      badgeClass: "bg-[#EEF7F2] text-[#1E5D3E] border-[#287A52]/30",
      dotClass: "bg-[#EEF7F2] text-[#287A52] border-[#287A52]/40",
    };
  }
  if (status === "current") {
    return {
      icon: CircleDot,
      badge: "Current step (illustrative)",
      badgeClass: "bg-[#FDF2F2] text-[#C62828] border-[#F3C5C5]",
      dotClass: "bg-[#FDF2F2] text-[#C62828] border-[#C62828]/40",
    };
  }
  return {
    icon: Clock,
    badge: "Upcoming (illustrative)",
    badgeClass: "bg-[#FAF8F6] text-[#52525B] border-[#E7E2DE]",
    dotClass: "bg-[#FAF8F6] text-[#71717A] border-[#E7E2DE]",
  };
}

export default function RequestStatusTimeline({ steps = [] }) {
  return (
    <div className="rounded-xl border border-[#E7E2DE] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7E2DE] pb-4">
        <h3 className="text-base font-semibold text-[#202124]">
          Illustrative Request Journey
        </h3>
        <span className="rounded-md border border-[#E7E2DE] bg-[#FAF8F6] px-2.5 py-1 text-xs font-medium text-[#71717A]">
          Sample statuses — not live tracking
        </span>
      </div>

      <ol className="mt-6 space-y-6">
        {steps.map((step, index) => {
          const visual = getStepVisuals(step.status);
          const Icon = visual.icon;
          const isLast = index === steps.length - 1;

          return (
            <li key={step.id} className="relative flex gap-4">
              {!isLast ? (
                <span
                  aria-hidden="true"
                  className="absolute left-4 top-9 bottom-[-1.5rem] w-px bg-[#E7E2DE]"
                />
              ) : null}

              <span
                className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${visual.dotClass}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>

              <div className="flex-1 pb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-[#202124]">
                    {step.label}
                  </p>
                  <span
                    className={`rounded border px-2 py-0.5 text-[11px] font-medium ${visual.badgeClass}`}
                  >
                    {visual.badge}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#52525B] leading-relaxed">
                  {step.detail}
                </p>
                <p className="mt-1 text-xs text-[#71717A]">{step.timeLabel}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
