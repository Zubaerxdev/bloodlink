"use client";

import { useState } from "react";
import { FileInput, MicOff, Sparkles } from "lucide-react";
import { Button } from "@heroui/react";
import { VOICE_REQUEST_EXAMPLES } from "@/data/sample-requests";

export default function VoiceRequestPreview({ onApplyDraft }) {
  const [selectedId, setSelectedId] = useState(VOICE_REQUEST_EXAMPLES[0].id);
  const [appliedMessage, setAppliedMessage] = useState("");

  const activeExample =
    VOICE_REQUEST_EXAMPLES.find((ex) => ex.id === selectedId) ||
    VOICE_REQUEST_EXAMPLES[0];

  function handleApply() {
    onApplyDraft(activeExample.extractedDraft);
    setAppliedMessage(
      `Loaded "${activeExample.label}" into the demo form below. Review all fields before submitting.`
    );
  }

  return (
    <section
      aria-labelledby="voice-preview-heading"
      className="rounded-xl border border-[#E7E2DE] bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#FDF2F2] text-[#C62828]">
              <MicOff className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2
              id="voice-preview-heading"
              className="text-base font-semibold text-[#202124]"
            >
              AI Bangla Voice-to-Request (Visual Draft Preview)
            </h2>
          </div>
          <p className="mt-1.5 text-sm text-[#52525B] leading-relaxed">
            Demonstrates how a family&apos;s spoken Bangla note could be structured into
            clear coordination fields.{" "}
            <strong className="font-medium text-[#202124]">
              No microphone access, speech recognition, or AI runs in this prototype.
            </strong>
          </p>
        </div>

        <span className="rounded-md border border-[#E7E2DE] bg-[#FAF8F6] px-2.5 py-1 text-xs font-medium text-[#71717A]">
          Static Example Draft
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Select Bangla voice draft example">
        {VOICE_REQUEST_EXAMPLES.map((example) => {
          const active = example.id === activeExample.id;
          return (
            <button
              key={example.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setSelectedId(example.id);
                setAppliedMessage("");
              }}
              className={`min-h-10 rounded-md border px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? "border-[#C62828] bg-[#FDF2F2] text-[#C62828]"
                  : "border-[#E7E2DE] bg-[#FAF8F6] text-[#52525B] hover:text-[#202124]"
              }`}
            >
              {example.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-lg border border-[#E7E2DE] bg-[#FAF8F6] p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#71717A]">
            Prewritten Sample Bangla Transcript
          </p>
          <p className="font-bangla mt-2 text-sm text-[#202124] leading-relaxed">
            &ldquo;{activeExample.banglaTranscript}&rdquo;
          </p>
          <p className="mt-2.5 border-t border-[#E7E2DE] pt-2.5 text-xs text-[#52525B]">
            English gloss: {activeExample.englishGloss}
          </p>
        </div>

        <div className="lg:col-span-5 rounded-lg border border-[#E7E2DE] bg-[#FAF8F6] p-4 flex flex-col justify-between">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#71717A]">
              <Sparkles className="h-3.5 w-3.5 text-[#C62828]" aria-hidden="true" />
              <span>Example Extracted Fields</span>
            </p>
            <dl className="mt-2.5 space-y-1.5 text-xs text-[#52525B]">
              <div className="flex justify-between gap-2">
                <dt className="text-[#71717A]">Blood Group:</dt>
                <dd className="font-semibold text-[#202124]">
                  {activeExample.extractedDraft.bloodGroup} (
                  {activeExample.extractedDraft.units} units)
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#71717A]">Location:</dt>
                <dd className="font-medium text-[#202124]">
                  {activeExample.extractedDraft.upazila},{" "}
                  {activeExample.extractedDraft.district}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#71717A]">Hospital:</dt>
                <dd className="text-right font-medium text-[#202124]">
                  {activeExample.extractedDraft.hospitalName}
                </dd>
              </div>
            </dl>
          </div>

          <Button
            type="button"
            variant="outline"
            onPress={handleApply}
            className="mt-4 min-h-10 w-full rounded-md border border-[#C62828] bg-white px-3 text-xs font-semibold text-[#C62828] hover:bg-[#FDF2F2]"
          >
            <FileInput className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Load sample draft into form</span>
          </Button>
        </div>
      </div>

      {appliedMessage ? (
        <p
          role="status"
          className="mt-3 rounded-md border border-[#287A52]/30 bg-[#EEF7F2] px-3.5 py-2 text-xs font-medium text-[#1E5D3E]"
        >
          {appliedMessage}
        </p>
      ) : null}
    </section>
  );
}
