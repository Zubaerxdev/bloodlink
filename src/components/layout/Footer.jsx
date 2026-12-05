import Link from "next/link";
import { Droplet, ShieldCheck } from "lucide-react";
import PageContainer from "@/components/shared/PageContainer";

const COORDINATE_LINKS = [
  { href: "/find-donors", label: "Find a Donor" },
  { href: "/donors", label: "Sample Donor Results" },
  { href: "/request-blood", label: "Emergency Request (Demo)" },
  { href: "/track-request", label: "Track Sample Request" },
];

const INFO_LINKS = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About & Modules" },
  { href: "/contact", label: "Contact & Help" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#E7E2DE] bg-white">
      <PageContainer className="py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#C62828] text-white">
                <Droplet className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-base font-semibold text-[#202124]">
                BloodLink
              </span>
            </Link>
            <p className="max-w-sm text-sm text-[#52525B] leading-relaxed">
              A Bangladesh-focused blood donation coordination prototype designed by
              Team TRIAXIS to organize donor discovery, emergency request drafts,
              and transparent request tracking.
            </p>
            <div className="rounded-md border border-[#E7E2DE] bg-[#FAF8F6] p-3.5 text-xs text-[#52525B] leading-relaxed">
              <div className="flex items-center gap-1.5 font-semibold text-[#202124] mb-1">
                <ShieldCheck className="h-4 w-4 text-[#287A52]" aria-hidden="true" />
                <span>Privacy & Prototype Notice</span>
              </div>
              This website is a static frontend prototype. All donors, hospital
              entries, and tracking timelines are fictional sample records. No real
              personal data is stored, and no request or alert is transmitted.
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#71717A]">
              Coordination Flows
            </h2>
            <ul className="mt-4 space-y-2.5">
              {COORDINATE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#52525B] hover:text-[#C62828] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#71717A]">
              Information & Trust
            </h2>
            <ul className="mt-4 space-y-2.5">
              {INFO_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#52525B] hover:text-[#C62828] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-[#71717A] leading-relaxed">
              Emergency note: In a real medical emergency in Bangladesh, contact a
              hospital blood bank directly or call local emergency services (999).
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#E7E2DE] pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center sm:justify-between">
          <p>BloodLink Frontend Prototype — Team TRIAXIS</p>
          <p>Static frontend demonstration • Fictional sample data only</p>
        </div>
      </PageContainer>
    </footer>
  );
}
