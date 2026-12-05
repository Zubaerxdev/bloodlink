import { Suspense } from "react";
import PageContainer from "@/components/shared/PageContainer";
import SectionHeading from "@/components/shared/SectionHeading";
import TrackRequestView from "@/components/requests/TrackRequestView";
import PrivacyNotice from "@/components/shared/PrivacyNotice";

export const metadata = {
  title: "Track Sample Request",
  description:
    "Inspect an illustrative BloodLink request timeline, masked sample contact handling, and sample human-review flags.",
};

export default function TrackRequestPage() {
  return (
    <section className="py-10 sm:py-14">
      <PageContainer className="space-y-8">
        <SectionHeading
          as="h1"
          eyebrow="Privacy & Trust"
          title="Track a sample request"
          description="Inspect how BloodLink communicates request stages in plain language, protects contact privacy, and highlights review flags for human coordinators. All statuses below are illustrative."
        />

        <Suspense
          fallback={
            <div className="rounded-xl border border-[#E7E2DE] bg-white p-6 text-sm text-[#52525B]">
              Loading sample tracking view...
            </div>
          }
        >
          <TrackRequestView />
        </Suspense>

        <PrivacyNotice
          title="Illustrative Tracking Only"
          message="Statuses displayed on this page do not represent real donor notifications, hospital verification, or live blood bank activity."
        />
      </PageContainer>
    </section>
  );
}
