"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, RotateCcw } from "lucide-react";
import {
  Button,
  FieldError,
  Input,
  Label,
  ListBox,
  Select,
  TextArea,
  TextField,
} from "@heroui/react";
import {
  BLOOD_GROUPS,
  DIVISIONS,
  getDistrictsForDivision,
  getUpazilasForDistrict,
} from "@/data/bangladesh-locations";
import { generateDemoReference } from "@/lib/utils";
import VoiceRequestPreview from "@/components/requests/VoiceRequestPreview";
import BloodSOSPreview from "@/components/requests/BloodSOSPreview";
import RequestReviewNotice from "@/components/requests/RequestReviewNotice";

const INITIAL_FORM = {
  patientName: "",
  bloodGroup: "",
  units: "1",
  hospitalName: "",
  division: "",
  district: "",
  upazila: "",
  requiredDateTime: "",
  contactName: "",
  contactPhone: "",
  notes: "",
};

const REQUIRED_KEYS = [
  "patientName",
  "bloodGroup",
  "units",
  "hospitalName",
  "division",
  "district",
  "upazila",
  "requiredDateTime",
  "contactName",
  "contactPhone",
];

function validateForm(values) {
  const errors = {};

  if (!values.patientName.trim()) {
    errors.patientName = "Enter a patient name (or sample label).";
  }
  if (!values.bloodGroup) {
    errors.bloodGroup = "Select the required blood group.";
  }
  const unitsNum = Number(values.units);
  if (!values.units.trim() || Number.isNaN(unitsNum) || unitsNum < 1 || unitsNum > 10) {
    errors.units = "Enter between 1 and 10 units.";
  }
  if (!values.hospitalName.trim()) {
    errors.hospitalName = "Enter the hospital or medical facility name.";
  }
  if (!values.division) {
    errors.division = "Select a division.";
  }
  if (!values.district) {
    errors.district = "Select a district.";
  }
  if (!values.upazila.trim()) {
    errors.upazila = "Select or enter an upazila / area.";
  }
  if (!values.requiredDateTime.trim()) {
    errors.requiredDateTime = "Specify when blood is needed.";
  }
  if (!values.contactName.trim()) {
    errors.contactName = "Enter a contact person's name.";
  }
  const phoneClean = values.contactPhone.trim();
  if (!phoneClean || phoneClean.length < 7) {
    errors.contactPhone = "Enter a sample contact number (at least 7 digits/chars).";
  }

  return errors;
}

export default function BloodRequestForm() {
  const searchParams = useSearchParams();
  const [values, setValues] = useState(() => ({
    ...INITIAL_FORM,
    bloodGroup: searchParams.get("bloodGroup") || "",
    division: searchParams.get("division") || "",
    district: searchParams.get("district") || "",
    upazila: searchParams.get("upazila") || "",
  }));
  const [errors, setErrors] = useState({});
  const [submittedRef, setSubmittedRef] = useState("");
  const [submittedSnapshot, setSubmittedSnapshot] = useState(null);
  const errorSummaryRef = useRef(null);

  const districts = getDistrictsForDivision(values.division);
  const upazilas = getUpazilasForDistrict(values.division, values.district);

  const filledRequiredCount = REQUIRED_KEYS.filter(
    (key) => String(values[key] || "").trim().length > 0
  ).length;

  function updateField(name, nextValue) {
    setValues((prev) => ({ ...prev, [name]: nextValue }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  }

  function handleDivisionChange(nextDivision) {
    setValues((prev) => ({
      ...prev,
      division: nextDivision ? String(nextDivision) : "",
      district: "",
      upazila: "",
    }));
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.division;
      return copy;
    });
  }

  function handleDistrictChange(nextDistrict) {
    setValues((prev) => ({
      ...prev,
      district: nextDistrict ? String(nextDistrict) : "",
      upazila: "",
    }));
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.district;
      return copy;
    });
  }

  function handleApplyVoiceDraft(draft) {
    setValues((prev) => ({
      ...prev,
      ...draft,
    }));
    setErrors({});
    setSubmittedRef("");
    setSubmittedSnapshot(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (submittedRef) return;

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setTimeout(() => {
        errorSummaryRef.current?.focus();
      }, 0);
      return;
    }

    const demoRef = generateDemoReference();
    setErrors({});
    setSubmittedRef(demoRef);
    setSubmittedSnapshot({ ...values });
  }

  function handleStartOver() {
    setValues(INITIAL_FORM);
    setErrors({});
    setSubmittedRef("");
    setSubmittedSnapshot(null);
  }

  const errorEntries = Object.entries(errors);

  if (submittedRef && submittedSnapshot) {
    return (
      <div className="space-y-6">
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-[#287A52]/40 bg-white p-6 sm:p-8"
        >
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF7F2] text-[#287A52]">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#287A52]">
                Demo Request Recorded Locally
              </p>
              <h2 className="mt-1 text-xl font-semibold text-[#202124]">
                This is a prototype. No real blood request was sent.
              </h2>
              <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                Your form passed local validation and generated an illustrative
                reference code below. Nothing was transmitted to any server,
                hospital, or donor.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-[#E7E2DE] bg-[#FAF8F6] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E2DE] pb-3">
              <div>
                <span className="text-xs text-[#71717A]">Sample Reference Code</span>
                <p className="text-lg font-bold tracking-tight text-[#202124]">
                  {submittedRef}
                </p>
              </div>
              <span className="rounded-md bg-[#FDF2F2] border border-[#F3C5C5] px-3 py-1 text-sm font-bold text-[#C62828]">
                {submittedSnapshot.bloodGroup} • {submittedSnapshot.units} unit(s)
              </span>
            </div>

            <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-[#71717A]">Patient (Demo)</dt>
                <dd className="font-medium text-[#202124]">
                  {submittedSnapshot.patientName}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#71717A]">Hospital / Facility</dt>
                <dd className="font-medium text-[#202124]">
                  {submittedSnapshot.hospitalName}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#71717A]">Location</dt>
                <dd className="font-medium text-[#202124]">
                  {submittedSnapshot.upazila}, {submittedSnapshot.district},{" "}
                  {submittedSnapshot.division}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#71717A]">Required Time</dt>
                <dd className="font-medium text-[#202124]">
                  {submittedSnapshot.requiredDateTime}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href={`/track-request?ref=${encodeURIComponent(submittedRef)}`}
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#C62828] px-5 text-sm font-semibold text-white hover:bg-[#A61F24]"
            >
              View sample tracking timeline
            </Link>
            <Button
              type="button"
              variant="outline"
              onPress={handleStartOver}
              className="min-h-11 rounded-md border border-[#E7E2DE] bg-white px-4 text-sm font-medium text-[#202124] hover:bg-[#FAF8F6]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Create another demo request</span>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <VoiceRequestPreview onApplyDraft={handleApplyVoiceDraft} />

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-xl border border-[#E7E2DE] bg-white p-5 sm:p-8 space-y-8"
      >
        {errorEntries.length > 0 ? (
          <div
            ref={errorSummaryRef}
            tabIndex={-1}
            role="alert"
            className="rounded-lg border border-[#F3C5C5] bg-[#FEF2F2] p-4 text-sm text-[#B42318]"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#911C13]">
                  Please complete the highlighted required fields ({errorEntries.length}{" "}
                  {errorEntries.length === 1 ? "issue" : "issues"})
                </p>
                <p className="mt-0.5 text-xs text-[#911C13]">
                  Your previously entered information has been preserved.
                </p>
              </div>
            </div>
          </div>
        ) : null}

        <fieldset className="space-y-4">
          <legend className="text-base font-semibold text-[#202124] border-b border-[#E7E2DE] pb-2 w-full">
            1. Patient &amp; blood requirement
          </legend>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <TextField
              fullWidth
              isRequired
              isInvalid={Boolean(errors.patientName)}
              className="sm:col-span-2 lg:col-span-1"
            >
              <Label className="text-sm font-medium text-[#202124]">
                Patient name <span className="text-[#C62828]">*</span>
              </Label>
              <Input
                value={values.patientName}
                onChange={(e) => updateField("patientName", e.target.value)}
                placeholder="e.g. Rafiqul Islam (Sample)"
                className="mt-1.5 min-h-11 border border-[#E7E2DE] bg-white px-3 text-base"
              />
              {errors.patientName ? (
                <FieldError className="mt-1 text-xs text-[#B42318]">
                  {errors.patientName}
                </FieldError>
              ) : null}
            </TextField>

            <div>
              <Select
                fullWidth
                isRequired
                isInvalid={Boolean(errors.bloodGroup)}
                variant="secondary"
                placeholder="Select blood group"
                value={values.bloodGroup || null}
                onChange={(val) =>
                  updateField("bloodGroup", val ? String(val) : "")
                }
              >
                <Label className="text-sm font-medium text-[#202124]">
                  Blood group <span className="text-[#C62828]">*</span>
                </Label>
                <Select.Trigger className="mt-1.5 min-h-11 border border-[#E7E2DE] bg-white">
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>
                <Select.Popover>
                  <ListBox>
                    {BLOOD_GROUPS.map((group) => (
                      <ListBox.Item key={group} id={group} textValue={group}>
                        {group}
                        <ListBox.ItemIndicator />
                      </ListBox.Item>
                    ))}
                  </ListBox>
                </Select.Popover>
                {errors.bloodGroup ? (
                  <FieldError className="mt-1 text-xs text-[#B42318]">
                    {errors.bloodGroup}
                  </FieldError>
                ) : null}
              </Select>
            </div>

            <TextField
              fullWidth
              isRequired
              isInvalid={Boolean(errors.units)}
            >
              <Label className="text-sm font-medium text-[#202124]">
                Number of units (bags) <span className="text-[#C62828]">*</span>
              </Label>
              <Input
                type="text"
                inputMode="numeric"
                value={values.units}
                onChange={(e) => updateField("units", e.target.value)}
                placeholder="e.g. 2"
                className="mt-1.5 min-h-11 border border-[#E7E2DE] bg-white px-3 text-base"
              />
              {errors.units ? (
                <FieldError className="mt-1 text-xs text-[#B42318]">
                  {errors.units}
                </FieldError>
              ) : null}
            </TextField>
          </div>
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="text-base font-semibold text-[#202124] border-b border-[#E7E2DE] pb-2 w-full">
            2. Hospital &amp; Bangladesh location
          </legend>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <TextField
              fullWidth
              isRequired
              isInvalid={Boolean(errors.hospitalName)}
            >
              <Label className="text-sm font-medium text-[#202124]">
                Hospital / medical facility name{" "}
                <span className="text-[#C62828]">*</span>
              </Label>
              <Input
                value={values.hospitalName}
                onChange={(e) => updateField("hospitalName", e.target.value)}
                placeholder="e.g. Dhanmondi General Hospital (Sample)"
                className="mt-1.5 min-h-11 border border-[#E7E2DE] bg-white px-3 text-base"
              />
              {errors.hospitalName ? (
                <FieldError className="mt-1 text-xs text-[#B42318]">
                  {errors.hospitalName}
                </FieldError>
              ) : null}
            </TextField>

            <TextField
              fullWidth
              isRequired
              isInvalid={Boolean(errors.requiredDateTime)}
            >
              <Label className="text-sm font-medium text-[#202124]">
                Required date &amp; time <span className="text-[#C62828]">*</span>
              </Label>
              <Input
                value={values.requiredDateTime}
                onChange={(e) => updateField("requiredDateTime", e.target.value)}
                placeholder="e.g. Today by 8:00 PM"
                className="mt-1.5 min-h-11 border border-[#E7E2DE] bg-white px-3 text-base"
              />
              {errors.requiredDateTime ? (
                <FieldError className="mt-1 text-xs text-[#B42318]">
                  {errors.requiredDateTime}
                </FieldError>
              ) : null}
            </TextField>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <Select
                fullWidth
                isRequired
                isInvalid={Boolean(errors.division)}
                variant="secondary"
                placeholder="Select division"
                value={values.division || null}
                onChange={handleDivisionChange}
              >
                <Label className="text-sm font-medium text-[#202124]">
                  Division <span className="text-[#C62828]">*</span>
                </Label>
                <Select.Trigger className="mt-1.5 min-h-11 border border-[#E7E2DE] bg-white">
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>
                <Select.Popover>
                  <ListBox>
                    {DIVISIONS.map((div) => (
                      <ListBox.Item key={div} id={div} textValue={div}>
                        {div}
                        <ListBox.ItemIndicator />
                      </ListBox.Item>
                    ))}
                  </ListBox>
                </Select.Popover>
                {errors.division ? (
                  <FieldError className="mt-1 text-xs text-[#B42318]">
                    {errors.division}
                  </FieldError>
                ) : null}
              </Select>
            </div>

            <div>
              <Select
                fullWidth
                isRequired
                isDisabled={!values.division}
                isInvalid={Boolean(errors.district)}
                variant="secondary"
                placeholder={
                  values.division ? "Select district" : "Choose division first"
                }
                value={values.district || null}
                onChange={handleDistrictChange}
              >
                <Label className="text-sm font-medium text-[#202124]">
                  District <span className="text-[#C62828]">*</span>
                </Label>
                <Select.Trigger className="mt-1.5 min-h-11 border border-[#E7E2DE] bg-white">
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>
                <Select.Popover>
                  <ListBox>
                    {districts.map((dist) => (
                      <ListBox.Item key={dist} id={dist} textValue={dist}>
                        {dist}
                        <ListBox.ItemIndicator />
                      </ListBox.Item>
                    ))}
                  </ListBox>
                </Select.Popover>
                {errors.district ? (
                  <FieldError className="mt-1 text-xs text-[#B42318]">
                    {errors.district}
                  </FieldError>
                ) : null}
              </Select>
            </div>

            <div>
              {upazilas.length > 0 ? (
                <Select
                  fullWidth
                  isRequired
                  isInvalid={Boolean(errors.upazila)}
                  variant="secondary"
                  placeholder="Select upazila / area"
                  value={values.upazila || null}
                  onChange={(val) =>
                    updateField("upazila", val ? String(val) : "")
                  }
                >
                  <Label className="text-sm font-medium text-[#202124]">
                    Upazila / area <span className="text-[#C62828]">*</span>
                  </Label>
                  <Select.Trigger className="mt-1.5 min-h-11 border border-[#E7E2DE] bg-white">
                    <Select.Value />
                    <Select.Indicator />
                  </Select.Trigger>
                  <Select.Popover>
                    <ListBox>
                      {upazilas.map((area) => (
                        <ListBox.Item key={area} id={area} textValue={area}>
                          {area}
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                      ))}
                    </ListBox>
                  </Select.Popover>
                  {errors.upazila ? (
                    <FieldError className="mt-1 text-xs text-[#B42318]">
                      {errors.upazila}
                    </FieldError>
                  ) : null}
                </Select>
              ) : (
                <TextField
                  fullWidth
                  isRequired
                  isInvalid={Boolean(errors.upazila)}
                >
                  <Label className="text-sm font-medium text-[#202124]">
                    Upazila / area <span className="text-[#C62828]">*</span>
                  </Label>
                  <Input
                    value={values.upazila}
                    onChange={(e) => updateField("upazila", e.target.value)}
                    placeholder="e.g. Dhanmondi"
                    className="mt-1.5 min-h-11 border border-[#E7E2DE] bg-white px-3 text-base"
                  />
                  {errors.upazila ? (
                    <FieldError className="mt-1 text-xs text-[#B42318]">
                      {errors.upazila}
                    </FieldError>
                  ) : null}
                </TextField>
              )}
            </div>
          </div>
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="text-base font-semibold text-[#202124] border-b border-[#E7E2DE] pb-2 w-full">
            3. Contact person (fictional demo example only)
          </legend>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <TextField
              fullWidth
              isRequired
              isInvalid={Boolean(errors.contactName)}
            >
              <Label className="text-sm font-medium text-[#202124]">
                Contact person&apos;s name <span className="text-[#C62828]">*</span>
              </Label>
              <Input
                value={values.contactName}
                onChange={(e) => updateField("contactName", e.target.value)}
                placeholder="e.g. Sadia Karim (Sample)"
                className="mt-1.5 min-h-11 border border-[#E7E2DE] bg-white px-3 text-base"
              />
              {errors.contactName ? (
                <FieldError className="mt-1 text-xs text-[#B42318]">
                  {errors.contactName}
                </FieldError>
              ) : null}
            </TextField>

            <TextField
              fullWidth
              isRequired
              isInvalid={Boolean(errors.contactPhone)}
            >
              <Label className="text-sm font-medium text-[#202124]">
                Contact number (fictional example){" "}
                <span className="text-[#C62828]">*</span>
              </Label>
              <Input
                type="tel"
                inputMode="tel"
                value={values.contactPhone}
                onChange={(e) => updateField("contactPhone", e.target.value)}
                placeholder="e.g. +880 1700-000000"
                className="mt-1.5 min-h-11 border border-[#E7E2DE] bg-white px-3 text-base"
              />
              {errors.contactPhone ? (
                <FieldError className="mt-1 text-xs text-[#B42318]">
                  {errors.contactPhone}
                </FieldError>
              ) : null}
            </TextField>
          </div>

          <TextField fullWidth>
            <Label className="text-sm font-medium text-[#202124]">
              Additional coordination notes (optional)
            </Label>
            <TextArea
              rows={3}
              value={values.notes}
              onChange={(e) => updateField("notes", e.target.value)}
              placeholder="e.g. Ward name, landmark, or blood component note (do not enter real sensitive medical data)."
              className="mt-1.5 border border-[#E7E2DE] bg-white p-3 text-base"
            />
          </TextField>
        </fieldset>

        <RequestReviewNotice
          units={values.units}
          completenessCount={filledRequiredCount}
          totalRequired={REQUIRED_KEYS.length}
        />

        <div className="flex flex-col gap-3 border-t border-[#E7E2DE] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="submit"
              variant="primary"
              className="min-h-12 rounded-md bg-[#C62828] px-6 text-sm font-semibold text-white hover:bg-[#A61F24]"
            >
              Submit demo request
            </Button>
            <button
              type="button"
              onClick={handleStartOver}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-[#E7E2DE] bg-white px-4 text-sm font-medium text-[#52525B] hover:text-[#202124] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset form</span>
            </button>
          </div>

          <p className="text-xs text-[#71717A]">
            Prototype only — submitting validates locally and sends nothing.
          </p>
        </div>
      </form>

      <BloodSOSPreview formValues={values} />
    </div>
  );
}
