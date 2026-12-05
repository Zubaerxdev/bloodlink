import Link from "next/link";
import { SearchX } from "lucide-react";

export default function EmptyState({
  title = "No matching sample records",
  description = "No fictional sample donors matched your selected filters. Try broadening the location or choosing another blood group.",
  actionLabel,
  actionHref,
  onReset,
}) {
  return (
    <div className="rounded-lg border border-[#E7E2DE] bg-white px-6 py-10 text-center">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF8F6] border border-[#E7E2DE] text-[#71717A]">
        <SearchX className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-[#202124]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-[#52525B] leading-relaxed">
        {description}
      </p>
      {(onReset || (actionLabel && actionHref)) ? (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {onReset ? (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center justify-center rounded-md border border-[#E7E2DE] bg-white px-4 py-2.5 text-sm font-medium text-[#202124] hover:bg-[#FAF8F6] transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          ) : null}
          {actionLabel && actionHref ? (
            <Link
              href={actionHref}
              className="inline-flex items-center justify-center rounded-md bg-[#C62828] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#A61F24] transition-colors"
            >
              {actionLabel}
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
