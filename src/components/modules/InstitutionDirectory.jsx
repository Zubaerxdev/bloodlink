"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import { SAMPLE_INSTITUTIONS } from "@/data/sample-modules";
import InstitutionCard from "@/components/modules/InstitutionCard";
import SectionHeading from "@/components/shared/SectionHeading";

const DIVISION_FILTERS = ["All", "Dhaka", "Chattogram", "Sylhet", "Rajshahi"];

export default function InstitutionDirectory() {
  const [selectedDivision, setSelectedDivision] = useState("All");

  const visibleInstitutions =
    selectedDivision === "All"
      ? SAMPLE_INSTITUTIONS
      : SAMPLE_INSTITUTIONS.filter((item) => item.division === selectedDivision);

  return (
    <section
      id="hospital-intelligence"
      aria-labelledby="hospital-directory-heading"
      className="space-y-6 scroll-mt-24"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Hospital Intelligence"
          title="Hospital Blood Bank Network (Sample Directory)"
          description="An illustrative layout of how participating hospitals and blood banks would present contact desks and services."
        />
      </div>

      <div className="rounded-lg border border-[#E9CFA7] bg-[#FEF6EA] p-4 text-xs text-[#7D4B0C] leading-relaxed">
        <div className="flex items-start gap-2.5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A76512]" aria-hidden="true" />
          <p>
            <strong>Sample listings only:</strong> These entries are fictional examples,
            not verified hospital partners or live blood stock. In a live platform,
            availability would appear only when directly updated by an institution.
          </p>
        </div>
      </div>

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter sample institutions by division"
      >
        {DIVISION_FILTERS.map((division) => {
          const active = selectedDivision === division;
          return (
            <button
              key={division}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedDivision(division)}
              className={`min-h-10 rounded-md border px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? "border-[#C62828] bg-[#FDF2F2] text-[#C62828]"
                  : "border-[#E7E2DE] bg-white text-[#52525B] hover:text-[#202124]"
              }`}
            >
              {division}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {visibleInstitutions.map((institution) => (
          <InstitutionCard key={institution.id} institution={institution} />
        ))}
      </div>
    </section>
  );
}
