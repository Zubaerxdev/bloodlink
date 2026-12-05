import { Building2, Clock, MapPin, Phone } from "lucide-react";

export default function InstitutionCard({ institution }) {
  return (
    <article className="rounded-xl border border-[#E7E2DE] bg-white p-5 flex flex-col justify-between gap-4">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#FAF8F6] border border-[#E7E2DE] text-[#C62828]">
              <Building2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-[#202124]">
                {institution.name}
              </h3>
              <p className="text-xs font-medium text-[#71717A]">
                {institution.type}
              </p>
            </div>
          </div>
          <span className="shrink-0 rounded border border-[#E7E2DE] bg-[#FAF8F6] px-2 py-0.5 text-[11px] font-medium text-[#52525B]">
            Sample Entry
          </span>
        </div>

        <dl className="space-y-1.5 text-sm text-[#52525B]">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#71717A]" aria-hidden="true" />
            <dt className="sr-only">Location</dt>
            <dd>{institution.location}</dd>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 shrink-0 text-[#71717A]" aria-hidden="true" />
            <dt className="sr-only">Hours</dt>
            <dd>{institution.hours}</dd>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#71717A]" aria-hidden="true" />
            <dt className="sr-only">Sample help desk</dt>
            <dd>{institution.helpDesk}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {institution.services.map((service) => (
            <span
              key={service}
              className="rounded-md border border-[#E7E2DE] bg-[#FAF8F6] px-2.5 py-1 text-xs text-[#52525B]"
            >
              {service}
            </span>
          ))}
        </div>
      </div>

      <p className="border-t border-[#E7E2DE] pt-3 text-xs text-[#71717A]">
        {institution.statusNote}
      </p>
    </article>
  );
}
