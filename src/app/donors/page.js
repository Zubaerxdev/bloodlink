import { Suspense } from "react";
import PageContainer from "@/components/shared/PageContainer";
import SectionHeading from "@/components/shared/SectionHeading";
import DonorResultsView from "@/components/donors/DonorResultsView";

export const metadata = {
  title: "Sample Donor Results",
  description:
    "View filtered fictional sample donors, sample ranking criteria, and illustrative Donor Backup Chain sequences.",
};

export default function DonorsPage() {
  return (
    <section className="py-10 sm:py-14">
      <PageContainer className="space-y-8">
        <SectionHeading
          as="h1"
          eyebrow="Donor Intelligence"
          title="Sample donor results"
          description="Explore fictional potential donor records, inspect sample readiness windows, and preview how a Donor Backup Chain orders alternative matches."
        />

        <Suspense
          fallback={
            <div className="rounded-xl border border-[#E7E2DE] bg-white p-6 text-sm text-[#52525B]">
              Loading sample donor records...
            </div>
          }
        >
          <DonorResultsView />
        </Suspense>
      </PageContainer>
    </section>
  );
}
