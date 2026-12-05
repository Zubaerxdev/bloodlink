import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Search, ShieldCheck } from "lucide-react";
import PageContainer from "@/components/shared/PageContainer";
import { BLOOD_GROUPS } from "@/data/bangladesh-locations";

export default function HeroSection() {
  return (
    <section className="border-b border-[#E7E2DE] bg-white py-12 sm:py-16">
      <PageContainer>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#E7E2DE] bg-[#FAF8F6] px-3 py-1 text-xs font-medium text-[#52525B]">
              <span className="h-2 w-2 rounded-full bg-[#C62828]" aria-hidden="true" />
              Bangladesh Blood Coordination Prototype • Team TRIAXIS
            </p>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#202124] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
              Clear blood donation coordination when families need answers fast.
            </h1>

            <p className="mt-4 max-w-xl text-base text-[#52525B] leading-relaxed sm:text-lg">
              Urgent blood requests often get lost across fragmented social media posts
              with missing locations or hospital details. BloodLink demonstrates a calm,
              structured workflow to search sample donors, format an emergency request,
              and follow an illustrative request timeline.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/find-donors"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#C62828] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#A61F24]"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Find a Donor</span>
              </Link>
              <Link
                href="/request-blood"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#202124] bg-white px-6 text-sm font-semibold text-[#202124] transition-colors hover:bg-[#FAF8F6]"
              >
                <span>Request Blood (Demo)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 border-t border-[#E7E2DE] pt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#71717A]">
                Quick sample search by blood group
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {BLOOD_GROUPS.map((group) => (
                  <Link
                    key={group}
                    href={`/donors?bloodGroup=${encodeURIComponent(group)}`}
                    className="inline-flex min-h-9 min-w-11 items-center justify-center rounded-md border border-[#E7E2DE] bg-[#FAF8F6] px-3 text-sm font-semibold text-[#202124] transition-colors hover:border-[#C62828] hover:bg-[#FDF2F2] hover:text-[#C62828]"
                  >
                    {group}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#E7E2DE] bg-[#FAF8F6] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-[#E7E2DE] pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C62828]">
                    Structured Request Preview
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#202124]">
                    Illustrative Coordination Card
                  </p>
                </div>
                <span className="rounded-md border border-[#E7E2DE] bg-white px-2.5 py-1 text-xs font-medium text-[#52525B]">
                  Sample Only
                </span>
              </div>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-start justify-between gap-4 border-b border-[#E7E2DE]/70 pb-2.5">
                  <dt className="text-[#71717A]">Blood Group & Units</dt>
                  <dd className="font-semibold text-[#202124]">O+ • 2 Units (Sample)</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-[#E7E2DE]/70 pb-2.5">
                  <dt className="text-[#71717A]">Facility & Area</dt>
                  <dd className="text-right font-medium text-[#202124]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#C62828]" aria-hidden="true" />
                      Dhanmondi, Dhaka
                    </span>
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-[#E7E2DE]/70 pb-2.5">
                  <dt className="text-[#71717A]">Backup Sequence</dt>
                  <dd className="text-right font-medium text-[#202124]">
                    1 primary + 2 sample backups
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#71717A]">Privacy Shield</dt>
                  <dd className="inline-flex items-center gap-1 font-medium text-[#287A52]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    Masked sample contact
                  </dd>
                </div>
              </dl>

              <div className="mt-5 rounded-lg border border-[#E7E2DE] bg-white p-3.5">
                <div className="flex items-start gap-2.5 text-xs text-[#52525B] leading-relaxed">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#287A52]"
                    aria-hidden="true"
                  />
                  <p>
                    No live donors are contacted in this prototype.{" "}
                    <Link
                      href="/track-request"
                      className="font-semibold text-[#C62828] underline underline-offset-2 hover:text-[#A61F24]"
                    >
                      Inspect sample tracking timeline
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
