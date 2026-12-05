import { Mail, MapPin, PhoneCall, ShieldAlert } from "lucide-react";
import PageContainer from "@/components/shared/PageContainer";
import SectionHeading from "@/components/shared/SectionHeading";
import ContactDemoForm from "@/components/modules/ContactDemoForm";

export const metadata = {
  title: "Contact & Help",
  description:
    "Demo contact information, prototype help guidance, and emergency escalation notice for BloodLink.",
};

export default function ContactPage() {
  return (
    <section className="py-10 sm:py-14">
      <PageContainer className="space-y-8">
        <SectionHeading
          as="h1"
          eyebrow="Contact & Help"
          title="Demo help desk & project contact"
          description="Questions about this TRIAXIS hackathon prototype or how the modules work? Review the sample help details below."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-xl border border-[#E7E2DE] bg-white p-5 sm:p-6 space-y-4">
              <h2 className="text-base font-semibold text-[#202124]">
                Prototype coordination desk (fictional)
              </h2>

              <dl className="space-y-3 text-sm text-[#52525B]">
                <div className="flex items-start gap-2.5">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C62828]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-[#71717A]">Demo Email</dt>
                    <dd className="font-medium text-[#202124]">
                      triaxis-demo@bloodlink.example
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <PhoneCall
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C62828]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-[#71717A]">
                      Sample Helpline Placeholder
                    </dt>
                    <dd className="font-medium text-[#202124]">
                      +880 17XX-000999 (fictional sample)
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C62828]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-[#71717A]">Focus Region</dt>
                    <dd className="font-medium text-[#202124]">
                      Dhaka &amp; nationwide divisions, Bangladesh
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-[#E9CFA7] bg-[#FEF6EA] p-5 text-sm text-[#7D4B0C] leading-relaxed">
              <div className="flex items-start gap-2.5">
                <ShieldAlert
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#A76512]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-[#202124]">
                    In a real emergency
                  </p>
                  <p className="mt-1 text-xs sm:text-sm">
                    Do not use this prototype for real medical coordination.
                    Contact your nearest hospital blood bank directly or dial
                    999 in Bangladesh for emergency assistance.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactDemoForm />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
