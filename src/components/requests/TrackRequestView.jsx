"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, Search } from "lucide-react";
import { Button, Input, Label, TextField } from "@heroui/react";
import { SAMPLE_REQUESTS } from "@/data/sample-requests";
import RequestStatusTimeline from "@/components/requests/RequestStatusTimeline";
import ReviewFlagPreview from "@/components/requests/ReviewFlagPreview";

function buildCustomDemoRecord(refCode) {
  return {
    reference: refCode,
    patientLabel: "Local Demo Submission (Sample)",
    bloodGroup: "Sample",
    units: "Demo",
    hospitalName: "Facility from local browser demo",
    location: "Bangladesh (sample entry)",
    requiredWindow: "Illustrative demo submission",
    contactPerson: "Demo Contact (masked)",
    maskedContact: "+880 17XX-XXXXXX",
    summaryStatus: "Illustrative: Local demo request created in this browser session",
    reviewFlag: {
      level: "clear",
      title: "Demo request format check passed (sample)",
      description:
        "This reference was generated locally by the prototype form. No backend storage, verification, or donor notification occurred.",
    },
    timeline: [
      {
        id: "demo-1",
        label: "Demo request created",
        detail:
          "Submitted locally in this browser session with prototype confirmation.",
        timeLabel: "Sample step 1",
        status: "completed",
      },
      {
        id: "demo-2",
        label: "Verification pending (illustrative)",
        detail:
          "Illustrative stage showing where a human coordinator would confirm facility details in a live system.",
        timeLabel: "Sample step 2",
        status: "current",
      },
      {
        id: "demo-3",
        label: "Potential donors notified (demo only)",
        detail:
          "Placeholder stage only — no real donor has been contacted.",
        timeLabel: "Sample step 3",
        status: "upcoming",
      },
    ],
  };
}

export default function TrackRequestView() {
  const searchParams = useSearchParams();
  const initialRef = searchParams.get("ref") || SAMPLE_REQUESTS[0].reference;

  const [inputRef, setInputRef] = useState(initialRef);
  const [activeRef, setActiveRef] = useState(initialRef);
  const [lookupError, setLookupError] = useState("");

  const normalized = activeRef.trim().toUpperCase();
  const matchedSample = SAMPLE_REQUESTS.find(
    (item) => item.reference.toUpperCase() === normalized
  );
  const isGeneratedDemoFormat = /^BL-DEMO-2026-\d{3}$/.test(normalized);
  const displayedRecord =
    matchedSample ||
    (isGeneratedDemoFormat ? buildCustomDemoRecord(normalized) : null);

  function handleSubmit(event) {
    event.preventDefault();
    const cleaned = inputRef.trim().toUpperCase();
    if (!cleaned) {
      setLookupError("Enter one of the sample references (for example BL-DEMO-2026-104).");
      return;
    }
    setLookupError("");
    setActiveRef(cleaned);
  }

  function handleSelectSample(refCode) {
    setInputRef(refCode);
    setActiveRef(refCode);
    setLookupError("");
  }

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-[#E7E2DE] bg-white p-5 sm:p-6 space-y-5">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-3 sm:flex-row sm:items-end"
        >
          <TextField fullWidth className="flex-1">
            <Label className="text-sm font-medium text-[#202124]">
              Sample request reference
            </Label>
            <Input
              value={inputRef}
              onChange={(e) => {
                setInputRef(e.target.value);
                if (lookupError) setLookupError("");
              }}
              placeholder="e.g. BL-DEMO-2026-104"
              className="mt-1.5 min-h-11 border border-[#E7E2DE] bg-white px-3 text-base"
            />
          </TextField>

          <Button
            type="submit"
            variant="primary"
            className="min-h-11 rounded-md bg-[#C62828] px-5 text-sm font-semibold text-white hover:bg-[#A61F24]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>View status</span>
          </Button>
        </form>

        {lookupError ? (
          <p role="alert" className="text-sm text-[#B42318]">
            {lookupError}
          </p>
        ) : null}

        <div className="border-t border-[#E7E2DE] pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#71717A]">
            Try sample records (including human-review flag examples)
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {SAMPLE_REQUESTS.map((sample) => {
              const isSelected =
                displayedRecord?.reference.toUpperCase() ===
                sample.reference.toUpperCase();
              return (
                <button
                  key={sample.reference}
                  type="button"
                  onClick={() => handleSelectSample(sample.reference)}
                  className={`min-h-9 rounded-md border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "border-[#C62828] bg-[#FDF2F2] text-[#C62828]"
                      : "border-[#E7E2DE] bg-[#FAF8F6] text-[#202124] hover:border-[#C62828]"
                  }`}
                >
                  {sample.reference} ({sample.bloodGroup})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {displayedRecord ? (
        <div className="space-y-6">
          <div className="rounded-xl border border-[#E7E2DE] bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E7E2DE] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C62828]">
                  Sample Tracking Record
                </p>
                <h2 className="mt-1 text-xl font-semibold text-[#202124]">
                  {displayedRecord.reference}
                </h2>
                <p className="mt-1 text-sm text-[#52525B]">
                  {displayedRecord.summaryStatus}
                </p>
              </div>
              <span className="rounded-md border border-[#E7E2DE] bg-[#FAF8F6] px-3 py-1.5 text-xs font-semibold text-[#202124]">
                Illustrative Sample Data
              </span>
            </div>

            <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="text-xs text-[#71717A]">Blood Group &amp; Units</dt>
                <dd className="mt-0.5 font-semibold text-[#202124]">
                  {displayedRecord.bloodGroup} • {displayedRecord.units} unit(s)
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#71717A]">Facility (Sample)</dt>
                <dd className="mt-0.5 font-medium text-[#202124]">
                  {displayedRecord.hospitalName}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#71717A]">Area</dt>
                <dd className="mt-0.5 font-medium text-[#202124]">
                  {displayedRecord.location}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#71717A]">Masked Contact Example</dt>
                <dd className="mt-0.5 font-medium text-[#202124]">
                  {displayedRecord.maskedContact}
                </dd>
              </div>
            </dl>
          </div>

          <ReviewFlagPreview reviewFlag={displayedRecord.reviewFlag} />

          <RequestStatusTimeline steps={displayedRecord.timeline} />
        </div>
      ) : (
        <div
          role="status"
          className="rounded-xl border border-[#E7E2DE] bg-white p-6 text-sm text-[#52525B]"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-[#A76512]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-[#202124]">
                No sample record found for &ldquo;{activeRef}&rdquo;
              </p>
              <p className="mt-1">
                This prototype does not query a live database. Select one of the
                sample references above (such as{" "}
                <button
                  type="button"
                  onClick={() => handleSelectSample("BL-DEMO-2026-104")}
                  className="font-semibold text-[#C62828] underline underline-offset-2 cursor-pointer"
                >
                  BL-DEMO-2026-104
                </button>
                ) to inspect an illustrative timeline.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
