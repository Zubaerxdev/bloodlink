import Link from "next/link";
import PageContainer from "@/components/shared/PageContainer";
import SectionHeading from "@/components/shared/SectionHeading";

const STEPS = [
  {
    number: "01",
    title: "Filter potential donors locally",
    description:
      "Select blood group and Bangladesh location (division, district, upazila) to explore fictional sample donor entries.",
    href: "/find-donors",
    linkLabel: "Open donor search",
  },
  {
    number: "02",
    title: "Prepare a structured request",
    description:
      "Capture patient needs, hospital name, units, and contact person in one clear form—or inspect a Bangla voice-draft example.",
    href: "/request-blood",
    linkLabel: "Try demo request",
  },
  {
    number: "03",
    title: "Review backup chain & privacy",
    description:
      "See how an ordered sequence of alternative sample donors and masked contact preferences reduce single-point delays.",
    href: "/donors?bloodGroup=O%2B",
    linkLabel: "See sample backup chain",
  },
  {
    number: "04",
    title: "Follow illustrative status steps",
    description:
      "Use a sample reference code to see how request stages, human review flags, and coordination updates are communicated.",
    href: "/track-request",
    linkLabel: "View sample tracking",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-14 sm:py-16">
      <PageContainer>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Coordination Process"
            title="How BloodLink organizes urgent requests"
            description="Four calm, predictable steps demonstrated with local fictional records."
          />
          <Link
            href="/how-it-works"
            className="text-sm font-semibold text-[#C62828] hover:text-[#A61F24] underline underline-offset-4 shrink-0"
          >
            Read full process & hospital directory
          </Link>
        </div>

        <ol className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E7E2DE] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li key={step.number} className="flex flex-col justify-between">
              <div>
                <span className="inline-block text-xs font-semibold tracking-wider text-[#C62828]">
                  STEP {step.number}
                </span>
                <h3 className="mt-2 text-base font-semibold text-[#202124]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                  {step.description}
                </p>
              </div>
              <div className="mt-4">
                <Link
                  href={step.href}
                  className="text-sm font-medium text-[#202124] underline decoration-[#E7E2DE] underline-offset-4 hover:decoration-[#C62828] hover:text-[#C62828]"
                >
                  {step.linkLabel}
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </PageContainer>
    </section>
  );
}
