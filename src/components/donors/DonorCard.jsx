"use client";

import Link from "next/link";
import {
  CalendarClock,
  CheckCircle2,
  Clock,
  Layers,
  MapPin,
  PauseCircle,
  Shield,
} from "lucide-react";
import { Button, Card, Chip, Modal } from "@heroui/react";
import DonorBackupChain from "@/components/donors/DonorBackupChain";
import ReadinessCalendarPreview from "@/components/donors/ReadinessCalendarPreview";
import { buildSampleBackupChain } from "@/lib/utils";

function getAvailabilityMeta(status) {
  if (status === "ready") {
    return {
      color: "success",
      icon: CheckCircle2,
      shortTag: "Sample: Ready window",
    };
  }
  if (status === "limited") {
    return {
      color: "warning",
      icon: Clock,
      shortTag: "Sample: Limited window",
    };
  }
  return {
    color: "default",
    icon: PauseCircle,
    shortTag: "Sample: Rest period",
  };
}

export default function DonorCard({ donor, allDonors }) {
  const availability = getAvailabilityMeta(donor.availabilityStatus);
  const StatusIcon = availability.icon;
  const backupChain = buildSampleBackupChain(allDonors, donor);

  const requestHref = `/request-blood?bloodGroup=${encodeURIComponent(
    donor.bloodGroup
  )}&division=${encodeURIComponent(donor.division)}&district=${encodeURIComponent(
    donor.district
  )}&upazila=${encodeURIComponent(donor.upazila)}`;

  return (
    <Card className="rounded-xl border border-[#E7E2DE] bg-white shadow-none">
      <Card.Header className="flex flex-row items-start justify-between gap-3 pb-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Card.Title className="text-base font-semibold text-[#202124]">
              {donor.displayName}
            </Card.Title>
            <span className="rounded border border-[#E7E2DE] bg-[#FAF8F6] px-1.5 py-0.5 text-[11px] font-medium text-[#71717A]">
              Sample record
            </span>
          </div>
          <Card.Description className="mt-1 flex items-center gap-1.5 text-sm text-[#52525B]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#71717A]" aria-hidden="true" />
            <span>
              {donor.upazila}, {donor.district}, {donor.division}
            </span>
          </Card.Description>
        </div>

        <span
          aria-label={`Blood group ${donor.bloodGroup}`}
          className="inline-flex h-10 min-w-12 items-center justify-center rounded-md bg-[#FDF2F2] border border-[#F3C5C5] px-2.5 text-base font-bold text-[#C62828]"
        >
          {donor.bloodGroup}
        </span>
      </Card.Header>

      <Card.Content className="space-y-3 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          <Chip color={availability.color} variant="soft" size="sm">
            <StatusIcon className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
            <Chip.Label>{availability.shortTag}</Chip.Label>
          </Chip>
        </div>

        <p className="text-sm text-[#52525B]">{donor.availabilityLabel}</p>

        <div className="space-y-1 text-xs text-[#71717A]">
          {donor.lastDonationDate ? (
            <p className="flex items-center gap-1.5">
              <CalendarClock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Sample last donation date: {donor.lastDonationDate}</span>
            </p>
          ) : null}
          <p className="flex items-center gap-1.5">
            <Shield className="h-3.5 w-3.5 shrink-0 text-[#287A52]" aria-hidden="true" />
            <span>
              Contact privacy: {donor.maskedContact} ({donor.preferredContact})
            </span>
          </p>
        </div>
      </Card.Content>

      <Card.Footer className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#E7E2DE] pt-4">
        <Modal>
          <Button
            variant="outline"
            size="sm"
            className="min-h-10 rounded-md border border-[#E7E2DE] bg-white px-3 text-xs font-semibold text-[#202124] hover:bg-[#FAF8F6]"
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Details & Backup Chain</span>
          </Button>
          <Modal.Backdrop>
            <Modal.Container size="lg" scroll="inside">
              <Modal.Dialog className="rounded-xl border border-[#E7E2DE] bg-white">
                <Modal.CloseTrigger />
                <Modal.Header>
                  <Modal.Heading className="text-lg font-semibold text-[#202124]">
                    {donor.displayName} — Sample Donor Details
                  </Modal.Heading>
                </Modal.Header>
                <Modal.Body className="space-y-5">
                  <div className="rounded-lg border border-[#E7E2DE] bg-[#FAF8F6] p-4 text-sm space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-[#202124]">
                        Blood Group: {donor.bloodGroup}
                      </span>
                      <span className="text-xs text-[#71717A]">
                        Fictional Sample Profile
                      </span>
                    </div>
                    <p className="text-[#52525B]">
                      Area: {donor.upazila}, {donor.district}, {donor.division}
                    </p>
                    <p className="text-[#52525B]">
                      Masked Contact Example: {donor.maskedContact}
                    </p>
                    <p className="text-xs text-[#71717A]">
                      {donor.notes} No real contact takes place in this prototype.
                    </p>
                  </div>

                  <ReadinessCalendarPreview donor={donor} />
                  <DonorBackupChain chain={backupChain} />
                </Modal.Body>
                <Modal.Footer className="flex flex-wrap justify-between gap-2 border-t border-[#E7E2DE] pt-3">
                  <Link
                    href={requestHref}
                    className="inline-flex min-h-10 items-center justify-center rounded-md bg-[#C62828] px-4 text-sm font-semibold text-white hover:bg-[#A61F24]"
                  >
                    Create Demo Request ({donor.bloodGroup})
                  </Link>
                  <Button
                    slot="close"
                    variant="outline"
                    className="min-h-10 rounded-md border border-[#E7E2DE] bg-white px-4 text-sm font-medium text-[#202124]"
                  >
                    Close
                  </Button>
                </Modal.Footer>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal>

        <Link
          href={requestHref}
          className="inline-flex min-h-10 items-center justify-center rounded-md bg-[#C62828] px-3.5 text-xs font-semibold text-white hover:bg-[#A61F24] transition-colors"
        >
          Contact request (demo)
        </Link>
      </Card.Footer>
    </Card>
  );
}
