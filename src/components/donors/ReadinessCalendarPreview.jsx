import { Calendar } from "lucide-react";

const DAYS = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];

export default function ReadinessCalendarPreview({ donor }) {
  const readyDays = donor?.readinessDays || [];

  return (
    <div className="rounded-lg border border-[#E7E2DE] bg-[#FAF8F6] p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#202124]">
          <Calendar className="h-4 w-4 text-[#C62828]" aria-hidden="true" />
          <span>Readiness Window Concept (Static Preview)</span>
        </div>
        <span className="text-[11px] font-medium text-[#71717A]">Sample only</span>
      </div>

      <p className="mt-1.5 text-xs text-[#52525B]">
        {donor.readinessWindow}
      </p>

      <div className="mt-3 grid grid-cols-7 gap-1.5" role="list" aria-label="Sample weekly readiness days">
        {DAYS.map((day) => {
          const isPreferred = readyDays.includes(day);
          return (
            <div
              key={day}
              role="listitem"
              className={`rounded-md border py-1.5 text-center text-xs font-medium ${
                isPreferred
                  ? "border-[#287A52]/40 bg-[#EEF7F2] text-[#1E5D3E]"
                  : "border-[#E7E2DE] bg-white text-[#71717A]"
              }`}
            >
              <span>{day}</span>
              <span className="sr-only">
                {isPreferred ? " — sample preferred day" : " — not marked"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
