import { Suspense } from "react";
import PageContainer from "@/components/shared/PageContainer";
import SectionHeading from "@/components/shared/SectionHeading";
import BloodRequestForm from "@/components/requests/BloodRequestForm";
import PrivacyNotice from "@/components/shared/PrivacyNotice";

export const metadata = {
  title: "Request Blood (Demo)",
  description:
    "Submit a local demonstration emergency blood request, inspect a Bangla voice-draft example, and preview a BloodSOS alert card.",
};

export default function RequestBloodPage() {
  return (
    <section className="py-10 sm:py-14">
      <PageContainer className="space-y-8">
        <SectionHeading
          as="h1"
          eyebrow="Emergency Intelligence"
          title="Emergency blood request (prototype demo)"
          description="Practice organizing patient blood group, units, facility, and contact details in one place. All checks run locally in your browser—no real request is transmitted."
        />

        <Suspense
          fallback={
            <div className="rounded-xl border border-[#E7E2DE] bg-white p-6 text-sm text-[#52525B]">
              Loading emergency request form...
            </div>
          }
        >
          <BloodRequestForm />
        </Suspense>

        <PrivacyNotice
          variant="warning"
          title="Emergency & Prototype Disclaimer"
          message="Do not enter real patient medical records or rely on this prototype during an active emergency. In Bangladesh, contact the hospital blood bank directly or call 999 for emergency services."
        />
      </PageContainer>
    </section>
  );
}
