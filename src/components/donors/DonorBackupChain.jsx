import { ArrowDown, Info, MapPin } from "lucide-react";
import { Chip } from "@heroui/react";

export default function DonorBackupChain({ chain }) {
  if (!chain || chain.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="rounded-md border border-[#E9CFA7] bg-[#FEF6EA] px-3.5 py-2.5 text-xs text-[#7D4B0C] leading-relaxed">
        <div className="flex items-start gap-2">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A76512]" aria-hidden="true" />
          <p>
            <strong>Donor Backup Chain (Illustrative Sequence):</strong> These fictional
            sample donors have <strong>not been contacted</strong> and their availability
            is not live.
          </p>
        </div>
      </div>

      <ol className="space-y-2.5">
        {chain.map((entry, index) => (
          <li key={entry.donor.id} className="space-y-2">
            <div className="rounded-lg border border-[#E7E2DE] bg-white p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FAF8F6] border border-[#E7E2DE] text-xs font-semibold text-[#202124]">
                    {entry.stepNumber}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#C62828]">
                    {entry.role}
                  </span>
                </div>
                <Chip color="accent" variant="soft" size="sm">
                  {entry.donor.bloodGroup}
                </Chip>
              </div>

              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-[#202124]">
                  {entry.donor.displayName}{" "}
                  <span className="font-normal text-xs text-[#71717A]">
                    (Sample)
                  </span>
                </p>
                <p className="inline-flex items-center gap-1 text-xs text-[#52525B]">
                  <MapPin className="h-3.5 w-3.5 text-[#71717A]" aria-hidden="true" />
                  {entry.donor.upazila}, {entry.donor.district}
                </p>
              </div>

              <p className="mt-1 text-xs text-[#52525B]">{entry.reason}</p>
            </div>

            {index < chain.length - 1 ? (
              <div className="flex justify-center text-[#71717A]" aria-hidden="true">
                <ArrowDown className="h-4 w-4" />
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
