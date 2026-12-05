import Link from "next/link";
import {
  Activity,
  Building2,
  HeartHandshake,
  ShieldCheck,
  Users,
} from "lucide-react";
import PageContainer from "@/components/shared/PageContainer";
import SectionHeading from "@/components/shared/SectionHeading";

const MODULES = [
  {
    name: "Emergency Intelligence",
    icon: Activity,
    summary:
      "Structured emergency blood request form with field validation, a prewritten Bangla voice-request draft preview, and a BloodSOS alert preview.",
    boundary: "Prototype boundary: local form & visual previews only; no mic or broadcast.",
    href: "/request-blood",
    cta: "Open Emergency Request",
  },
  {
    name: "Donor Intelligence",
    icon: Users,
    summary:
      "Local sample donor filtering across Bangladesh divisions, transparent sample ordering criteria, a static Donor Backup Chain, and readiness window previews.",
    boundary: "Prototype boundary: fictional records only; no live availability or GPS.",
    href: "/find-donors",
    cta: "Search Sample Donors",
  },
  {
    name: "Hospital Intelligence",
    icon: Building2,
    summary:
      "An illustrative Hospital Blood Bank Network directory presenting facility location, sample help-desk info, and service scope.",
    boundary: "Prototype boundary: sample listings only; no live blood inventory claims.",
    href: "/how-it-works#hospital-intelligence",
    cta: "Browse Sample Directory",
  },
  {
    name: "Community Intelligence",
    icon: HeartHandshake,
    summary:
      "Explains the consent-based Thalassemia Donor Circle concept for recurring transfusion support and voluntary community coordination.",
    boundary: "Prototype boundary: static explainer & sample layout; no patient records.",
    href: "/about#community-intelligence",
    cta: "Explore Donor Circle",
  },
  {
    name: "Privacy & Trust",
    icon: ShieldCheck,
    summary:
      "Masked fictional contacts, plain-language consent guidance, illustrative request tracking, and sample human-review flags.",
    boundary: "Prototype boundary: illustrative timeline & sample flags; no automated fraud verdicts.",
    href: "/track-request",
    cta: "View Sample Tracking",
  },
];

export default function ModuleOverview() {
  return (
    <section className="border-t border-[#E7E2DE] bg-white py-14 sm:py-16">
      <PageContainer>
        <SectionHeading
          eyebrow="Product Architecture"
          title="Five coordination modules in this prototype"
          description="Every capability below is demonstrated safely in the browser using local fictional records, without backend services or live outreach."
        />

        <div className="mt-8 divide-y divide-[#E7E2DE] border-y border-[#E7E2DE]">
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.name}
                className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:items-center md:gap-8"
              >
                <div className="md:col-span-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#E7E2DE] bg-[#FAF8F6] text-[#C62828]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold text-[#202124]">
                    {mod.name}
                  </h3>
                </div>

                <div className="md:col-span-5 space-y-1">
                  <p className="text-sm text-[#52525B] leading-relaxed">
                    {mod.summary}
                  </p>
                  <p className="text-xs text-[#71717A]">{mod.boundary}</p>
                </div>

                <div className="md:col-span-3 md:text-right">
                  <Link
                    href={mod.href}
                    className="inline-flex min-h-10 items-center justify-center rounded-md border border-[#E7E2DE] bg-[#FAF8F6] px-4 text-sm font-medium text-[#202124] transition-colors hover:border-[#C62828] hover:bg-[#FDF2F2] hover:text-[#C62828]"
                  >
                    {mod.cta}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
