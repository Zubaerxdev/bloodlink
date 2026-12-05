import { CheckCircle2, HeartHandshake, ShieldCheck } from "lucide-react";
import { THALASSEMIA_CIRCLE_SAMPLE } from "@/data/sample-modules";
import SectionHeading from "@/components/shared/SectionHeading";

export default function ThalassemiaCircleSection() {
  return (
    <section
      id="community-intelligence"
      aria-labelledby="thalassemia-circle-heading"
      className="space-y-6 scroll-mt-24"
    >
      <SectionHeading
        eyebrow="Community Intelligence"
        title="Thalassemia Donor Circle (Concept & Sample Layout)"
        description={THALASSEMIA_CIRCLE_SAMPLE.purpose}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-xl border border-[#E7E2DE] bg-white p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#FDF2F2] text-[#C62828]">
              <HeartHandshake className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3
              id="thalassemia-circle-heading"
              className="text-base font-semibold text-[#202124]"
            >
              Consent &amp; Privacy Guardrails
            </h3>
          </div>

          <ul className="space-y-3 text-sm text-[#52525B]">
            {THALASSEMIA_CIRCLE_SAMPLE.consentPrinciples.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#287A52]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 rounded-xl border border-[#E7E2DE] bg-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7E2DE] pb-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C62828]">
                Static Circle Layout
              </p>
              <h3 className="text-base font-semibold text-[#202124]">
                {THALASSEMIA_CIRCLE_SAMPLE.circleName}
              </h3>
            </div>
            <span className="rounded border border-[#E7E2DE] bg-[#FAF8F6] px-2 py-0.5 text-[11px] font-medium text-[#71717A]">
              Sample Only
            </span>
          </div>

          <div className="space-y-3">
            {THALASSEMIA_CIRCLE_SAMPLE.sampleSlots.map((slot) => (
              <div
                key={slot.slot}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E7E2DE] bg-[#FAF8F6] px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-[#202124]">
                    {slot.slot}
                  </p>
                  <p className="text-xs text-[#52525B]">{slot.role}</p>
                </div>
                <div className="text-right">
                  <span className="inline-block rounded bg-[#FDF2F2] border border-[#F3C5C5] px-2 py-0.5 text-xs font-semibold text-[#C62828]">
                    {slot.bloodGroup}
                  </span>
                  <p className="mt-1 text-[11px] text-[#71717A]">
                    {slot.cadence}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="flex items-start gap-2 text-xs text-[#71717A] leading-relaxed pt-1">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#287A52]" aria-hidden="true" />
            <span>
              Prototype boundary: no real patient records, group sign-ups, or
              automated reminders exist in this prototype.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
