import Link from "next/link";
import HeroSection from "@/components/home/HeroSection";
import HowItWorks from "@/components/home/HowItWorks";
import ModuleOverview from "@/components/home/ModuleOverview";
import PageContainer from "@/components/shared/PageContainer";
import PrivacyNotice from "@/components/shared/PrivacyNotice";

export const metadata = {
  title: "Home",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HowItWorks />
      <ModuleOverview />
      <section className="py-12 sm:py-14">
        <PageContainer>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <PrivacyNotice
                title="Built for clarity and privacy — prototype scope"
                message="BloodLink never displays real donor phone numbers, residential addresses, or patient medical records in this prototype. All donor listings, hospital entries, and tracking statuses are fictional demonstrations."
              />
            </div>
            <div className="lg:col-span-5 flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Link
                href="/about"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#E7E2DE] bg-white px-5 text-sm font-medium text-[#202124] hover:bg-[#FAF8F6]"
              >
                About BloodLink
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#202124] px-5 text-sm font-medium text-white hover:bg-[#3A3B40]"
              >
                Demo Contact & Help
              </Link>
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
