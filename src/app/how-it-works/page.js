import Link from "next/link";
import PageContainer from "@/components/shared/PageContainer";
import SectionHeading from "@/components/shared/SectionHeading";
import InstitutionDirectory from "@/components/modules/InstitutionDirectory";
import PrivacyNotice from "@/components/shared/PrivacyNotice";

export const metadata = {
  title: "How It Works",
  description:
    "Understand BloodLink's coordination steps, general blood donation notes, and sample Hospital Blood Bank Network directory.",
};

const PROCESS_DETAILS = [
  {
    step: "1. Structured search before panic",
    body: "Families start on Find Donors by selecting blood group and Bangladesh division, district, or upazila. In this prototype, the search filters local fictional donor profiles and explains why each result appears.",
  },
  {
    step: "2. One clear emergency request",
    body: "Instead of rewriting fragmented messages, Request Blood collects patient label, blood group, units, hospital, location, required time, and contact person in one place—plus previews how a Bangla voice draft or BloodSOS card could look.",
  },
  {
    step: "3. Backup sequence instead of a dead end",
    body: "Each sample donor card includes a Donor Backup Chain preview showing alternative sample donors in order if an earlier option cannot respond.",
  },
  {
    step: "4. Plain-language tracking & human review",
    body: "Track Request shows an illustrative status timeline and explains how duplicate or high-unit flags are routed for human review rather than automated rejection.",
  },
];

const DONATION_NOTES = [
  "Always follow hospital blood bank screening, cross-matching, and physician guidance before any transfusion.",
  "Voluntary donors generally wait an appropriate recovery interval between whole-blood donations.",
  "Carry valid identification and hydrate well before visiting a licensed hospital blood bank.",
  "BloodLink never provides medical clearance or guarantees donor availability.",
];

export default function HowItWorksPage() {
  return (
    <section className="py-10 sm:py-14">
      <PageContainer className="space-y-14">
        <div className="space-y-8">
          <SectionHeading
            as="h1"
            eyebrow="Coordination Guide"
            title="How BloodLink works"
            description="A transparent walk-through of how BloodLink organizes urgent blood requests, sample donor discovery, and institutional reference listings."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {PROCESS_DETAILS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[#E7E2DE] bg-white p-5 sm:p-6"
              >
                <h2 className="text-base font-semibold text-[#202124]">
                  {item.step}
                </h2>
                <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-[#E7E2DE] bg-white p-5 sm:p-6">
            <h2 className="text-base font-semibold text-[#202124]">
              General blood donation awareness notes
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#52525B]">
              {DONATION_NOTES.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/find-donors"
                className="inline-flex min-h-10 items-center justify-center rounded-md bg-[#C62828] px-4 text-sm font-semibold text-white hover:bg-[#A61F24]"
              >
                Try sample donor search
              </Link>
              <Link
                href="/request-blood"
                className="inline-flex min-h-10 items-center justify-center rounded-md border border-[#E7E2DE] bg-[#FAF8F6] px-4 text-sm font-medium text-[#202124] hover:bg-[#F3EFEA]"
              >
                Try demo request form
              </Link>
            </div>
          </div>
        </div>

        <hr className="border-[#E7E2DE]" />

        <InstitutionDirectory />

        <PrivacyNotice />
      </PageContainer>
    </section>
  );
}
