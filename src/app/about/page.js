import Link from "next/link";
import PageContainer from "@/components/shared/PageContainer";
import SectionHeading from "@/components/shared/SectionHeading";
import ThalassemiaCircleSection from "@/components/modules/ThalassemiaCircleSection";
import PrivacyNotice from "@/components/shared/PrivacyNotice";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Team TRIAXIS's BloodLink mission, the coordination problem in Bangladesh, and the Thalassemia Donor Circle concept.",
};

export default function AboutPage() {
  return (
    <section className="py-10 sm:py-14">
      <PageContainer className="space-y-14">
        <div className="space-y-8">
          <SectionHeading
            as="h1"
            eyebrow="About BloodLink"
            title="Built by Team TRIAXIS to make blood coordination calmer and clearer"
            description="When a family urgently needs blood in Bangladesh, critical time is often lost searching across scattered social posts and unformatted messages."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 rounded-xl border border-[#E7E2DE] bg-white p-6 space-y-3">
              <h2 className="text-lg font-semibold text-[#202124]">
                The problem we are addressing
              </h2>
              <p className="text-sm text-[#52525B] leading-relaxed">
                Families under pressure frequently share urgent pleas across
                chat groups and social feeds without a consistent structure. Key
                details—blood group, number of units, exact hospital facility,
                upazila/district, and safe contact preferences—get missed or
                duplicated.
              </p>
              <p className="text-sm text-[#52525B] leading-relaxed">
                At the same time, voluntary donors want clear information and
                control over when and how their contact details are shared.
              </p>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-[#E7E2DE] bg-white p-6 space-y-3">
              <h2 className="text-lg font-semibold text-[#202124]">
                What this prototype demonstrates
              </h2>
              <p className="text-sm text-[#52525B] leading-relaxed">
                This preliminary submission is a static frontend prototype
                covering five product modules—Emergency Intelligence, Donor
                Intelligence, Hospital Intelligence, Community Intelligence, and
                Privacy &amp; Trust—using strictly local fictional sample data.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/find-donors"
                  className="inline-flex min-h-10 items-center justify-center rounded-md bg-[#C62828] px-4 text-sm font-semibold text-white hover:bg-[#A61F24]"
                >
                  Explore sample donors
                </Link>
                <Link
                  href="/track-request"
                  className="inline-flex min-h-10 items-center justify-center rounded-md border border-[#E7E2DE] bg-[#FAF8F6] px-4 text-sm font-medium text-[#202124]"
                >
                  Inspect sample tracking
                </Link>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-[#E7E2DE]" />

        <ThalassemiaCircleSection />

        <PrivacyNotice
          title="Honest Prototype Commitments"
          message="BloodLink does not claim verified donors, live hospital inventory, automated medical clearance, or active notifications in this prototype stage."
        />
      </PageContainer>
    </section>
  );
}
