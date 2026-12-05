"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Info } from "lucide-react";
import { SAMPLE_DONORS } from "@/data/sample-donors";
import { filterAndRankSampleDonors } from "@/lib/utils";
import DonorSearchForm from "@/components/donors/DonorSearchForm";
import DonorCard from "@/components/donors/DonorCard";
import EmptyState from "@/components/shared/EmptyState";
import PrivacyNotice from "@/components/shared/PrivacyNotice";

export default function DonorResultsView() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const filters = useMemo(
    () => ({
      bloodGroup: searchParams.get("bloodGroup") || "",
      division: searchParams.get("division") || "",
      district: searchParams.get("district") || "",
      upazila: searchParams.get("upazila") || "",
      availability: searchParams.get("availability") || "",
    }),
    [searchParams]
  );

  const results = useMemo(
    () => filterAndRankSampleDonors(SAMPLE_DONORS, filters),
    [filters]
  );

  const activeSummaryParts = [
    filters.bloodGroup && `Blood group: ${filters.bloodGroup}`,
    filters.division && `Division: ${filters.division}`,
    filters.district && `District: ${filters.district}`,
    filters.upazila && `Upazila: ${filters.upazila}`,
    filters.availability && `Readiness: ${filters.availability}`,
  ].filter(Boolean);

  return (
    <div className="space-y-8">
      <DonorSearchForm key={searchParams.toString()} initialFilters={filters} compact />

      <div className="rounded-lg border border-[#E7E2DE] bg-white p-4 text-sm text-[#52525B]">
        <div className="flex items-start gap-2.5">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#C62828]"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="font-semibold text-[#202124]">
              Transparent Sample Ranking Criteria
            </p>
            <p className="text-xs sm:text-sm leading-relaxed">
              Sample results are sorted locally by: (1) matching blood group, (2)
              selected Bangladesh division/district/upazila, and (3) donor-stated
              readiness window. These are fictional sample records—not live
              availability, medical compatibility clearance, or GPS distance.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-[#202124]">
            {results.length} {results.length === 1 ? "sample result" : "sample results"}
          </h2>
          <p className="text-xs text-[#71717A]">
            {activeSummaryParts.length > 0
              ? activeSummaryParts.join(" • ")
              : "Showing all fictional sample donor profiles"}
          </p>
        </div>

        <Link
          href="/request-blood"
          className="text-sm font-semibold text-[#C62828] hover:text-[#A61F24] underline underline-offset-4"
        >
          Proceed to emergency demo request
        </Link>
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {results.map((donor) => (
            <DonorCard key={donor.id} donor={donor} allDonors={SAMPLE_DONORS} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No sample donors match those filters"
          description="No fictional donor record matched that exact blood group and location combination. Try clearing the upazila or district filter, or submit a demo emergency request."
          onReset={() => router.push("/donors?all=1")}
          actionLabel="Create Demo Request"
          actionHref={
            filters.bloodGroup
              ? `/request-blood?bloodGroup=${encodeURIComponent(filters.bloodGroup)}`
              : "/request-blood"
          }
        />
      )}

      <PrivacyNotice
        title="Donor Intelligence Boundary"
        message="Opening 'Details & Backup Chain' shows an illustrative fallback sequence of fictional sample donors. No person has been notified or contacted."
      />
    </div>
  );
}
