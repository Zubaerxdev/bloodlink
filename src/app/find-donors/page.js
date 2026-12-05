import Link from "next/link";
import PageContainer from "@/components/shared/PageContainer";
import SectionHeading from "@/components/shared/SectionHeading";
import DonorSearchForm from "@/components/donors/DonorSearchForm";
import PrivacyNotice from "@/components/shared/PrivacyNotice";
import { BLOOD_GROUPS } from "@/data/bangladesh-locations";

export const metadata = {
  title: "Find Donors",
  description:
    "Filter fictional sample blood donors in Bangladesh by blood group and division, district, or upazila.",
};

export default function FindDonorsPage() {
  return (
    <section className="py-10 sm:py-14">
      <PageContainer className="space-y-8">
        <SectionHeading
          as="h1"
          eyebrow="Donor Intelligence"
          title="Find potential donors (sample directory)"
          description="Choose a blood group and Bangladesh location to filter our local fictional donor dataset. Results include sample ranking explanations and an illustrative Donor Backup Chain."
        />

        <DonorSearchForm />

        <div className="rounded-xl border border-[#E7E2DE] bg-white p-5 sm:p-6">
          <h2 className="text-sm font-semibold text-[#202124]">
            Direct shortcuts by blood group
          </h2>
          <p className="mt-1 text-xs text-[#52525B]">
            Jump straight to sample donor cards for a specific group.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {BLOOD_GROUPS.map((group) => (
              <Link
                key={group}
                href={`/donors?bloodGroup=${encodeURIComponent(group)}`}
                className="inline-flex min-h-10 min-w-14 items-center justify-center rounded-md border border-[#E7E2DE] bg-[#FAF8F6] px-3 text-sm font-semibold text-[#202124] hover:border-[#C62828] hover:bg-[#FDF2F2] hover:text-[#C62828] transition-colors"
              >
                {group}
              </Link>
            ))}
          </div>
        </div>

        <PrivacyNotice
          title="Sample Data Notice"
          message="This search filters local fictional JavaScript data only. Availability labels reflect sample donor-stated windows, not live readiness or medical screening."
        />
      </PageContainer>
    </section>
  );
}
