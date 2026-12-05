"use client";

import { useState } from "react";
import { Eye, EyeOff, MapPin, Radio } from "lucide-react";
import { Button } from "@heroui/react";

export default function BloodSOSPreview({ formValues }) {
  const [showPreview, setShowPreview] = useState(false);

  const bloodGroup = formValues?.bloodGroup || "O+";
  const units = formValues?.units || "2";
  const hospital =
    formValues?.hospitalName?.trim() || "Dhaka City General Hospital (Sample)";
  const area = [formValues?.upazila, formValues?.district, formValues?.division]
    .filter(Boolean)
    .join(", ") || "Dhanmondi, Dhaka";
  const timing = formValues?.requiredDateTime?.trim() || "Today, 8:00 PM (Sample)";

  return (
    <aside
      aria-labelledby="bloodsos-heading"
      className="rounded-xl border border-[#E7E2DE] bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#FDF2F2] text-[#C62828]">
            <Radio className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="bloodsos-heading"
              className="text-base font-semibold text-[#202124]"
            >
              BloodSOS Broadcasting (Visual Alert Preview)
            </h2>
            <p className="mt-1 text-xs text-[#52525B] leading-relaxed">
              Shows how an urgent structured alert card could look to nearby
              consenting volunteers.{" "}
              <strong className="font-medium text-[#202124]">
                Visual preview only — no broadcast or notification is sent.
              </strong>
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onPress={() => setShowPreview((prev) => !prev)}
          aria-expanded={showPreview}
          className="min-h-10 rounded-md border border-[#E7E2DE] bg-[#FAF8F6] px-3.5 text-xs font-semibold text-[#202124] hover:bg-[#F3EFEA]"
        >
          {showPreview ? (
            <>
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hide alert preview</span>
            </>
          ) : (
            <>
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Preview BloodSOS card</span>
            </>
          )}
        </Button>
      </div>

      {showPreview ? (
        <div className="mt-4 rounded-lg border-2 border-dashed border-[#C62828]/40 bg-[#FAF8F6] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7E2DE] pb-3">
            <span className="inline-flex items-center gap-1.5 rounded bg-[#C62828] px-2.5 py-1 text-xs font-semibold text-white">
              BloodSOS Preview • {bloodGroup}
            </span>
            <span className="text-xs font-semibold text-[#A76512]">
              PREVIEW ONLY — NOT BROADCAST
            </span>
          </div>

          <div className="mt-3 space-y-2 text-sm text-[#202124]">
            <p className="font-semibold">
              Need {units} {Number(units) === 1 ? "unit" : "units"} of {bloodGroup}{" "}
              blood
            </p>
            <p className="text-[#52525B]">{hospital}</p>
            <p className="inline-flex items-center gap-1.5 text-xs text-[#52525B]">
              <MapPin className="h-3.5 w-3.5 text-[#C62828]" aria-hidden="true" />
              <span>
                {area} • Needed: {timing}
              </span>
            </p>
          </div>

          <p className="mt-3 border-t border-[#E7E2DE] pt-2.5 text-xs text-[#71717A]">
            In a future live version, contact numbers stay masked until a donor
            accepts. This prototype performs zero network calls or messaging.
          </p>
        </div>
      ) : null}
    </aside>
  );
}
