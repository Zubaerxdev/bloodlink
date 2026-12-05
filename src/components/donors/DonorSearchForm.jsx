"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, RotateCcw, Search } from "lucide-react";
import { Button, Label, ListBox, Select } from "@heroui/react";
import {
  BLOOD_GROUPS,
  DIVISIONS,
  getDistrictsForDivision,
  getUpazilasForDistrict,
} from "@/data/bangladesh-locations";

const AVAILABILITY_OPTIONS = [
  { id: "ready", label: "Sample: General / Weekend ready" },
  { id: "limited", label: "Sample: Limited time window" },
  { id: "cooldown", label: "Sample: Recent donation rest period" },
];

export default function DonorSearchForm({
  initialFilters = {},
  compact = false,
  onApplyFilters,
}) {
  const router = useRouter();
  const [bloodGroup, setBloodGroup] = useState(initialFilters.bloodGroup || null);
  const [division, setDivision] = useState(initialFilters.division || null);
  const [district, setDistrict] = useState(initialFilters.district || null);
  const [upazila, setUpazila] = useState(initialFilters.upazila || null);
  const [availability, setAvailability] = useState(
    initialFilters.availability || null
  );
  const [formError, setFormError] = useState("");

  const districts = getDistrictsForDivision(division);
  const upazilas = getUpazilasForDistrict(division, district);

  function handleDivisionChange(nextDivision) {
    setDivision(nextDivision || null);
    setDistrict(null);
    setUpazila(null);
    setFormError("");
  }

  function handleDistrictChange(nextDistrict) {
    setDistrict(nextDistrict || null);
    setUpazila(null);
    setFormError("");
  }

  function buildSearchUrl(filters) {
    const params = new URLSearchParams();
    if (filters.bloodGroup) params.set("bloodGroup", String(filters.bloodGroup));
    if (filters.division) params.set("division", String(filters.division));
    if (filters.district) params.set("district", String(filters.district));
    if (filters.upazila) params.set("upazila", String(filters.upazila));
    if (filters.availability)
      params.set("availability", String(filters.availability));
    const query = params.toString();
    return query ? `/donors?${query}` : "/donors?all=1";
  }

  function handleSubmit(event) {
    event.preventDefault();
    const hasAnyFilter =
      bloodGroup || division || district || upazila || availability;

    if (!hasAnyFilter) {
      setFormError(
        "Select at least a blood group or a division to search, or click 'Browse all sample donors'."
      );
      return;
    }

    setFormError("");
    const nextFilters = {
      bloodGroup: bloodGroup ? String(bloodGroup) : "",
      division: division ? String(division) : "",
      district: district ? String(district) : "",
      upazila: upazila ? String(upazila) : "",
      availability: availability ? String(availability) : "",
    };

    if (onApplyFilters) {
      onApplyFilters(nextFilters);
    }
    router.push(buildSearchUrl(nextFilters));
  }

  function handleReset() {
    setBloodGroup(null);
    setDivision(null);
    setDistrict(null);
    setUpazila(null);
    setAvailability(null);
    setFormError("");
    if (onApplyFilters) {
      onApplyFilters({});
      router.push("/donors?all=1");
    }
  }

  return (
    <search>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-xl border border-[#E7E2DE] bg-white p-5 sm:p-6"
      >
        <div
          className={`grid grid-cols-1 gap-4 ${
            compact
              ? "sm:grid-cols-2 lg:grid-cols-5"
              : "sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          <div>
            <Select
              fullWidth
              variant="secondary"
              placeholder="Any blood group"
              value={bloodGroup}
              onChange={(val) => {
                setBloodGroup(val);
                setFormError("");
              }}
              onClear={() => setBloodGroup(null)}
            >
              <Label className="text-sm font-medium text-[#202124]">
                Blood group
              </Label>
              <Select.Trigger className="mt-1.5 min-h-11 border border-[#E7E2DE] bg-white">
                <Select.Value />
                {bloodGroup ? <Select.ClearButton /> : null}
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
            </Select>
          </div>

          <div>
            <Select
              fullWidth
              variant="secondary"
              placeholder="Any division"
              value={division}
              onChange={handleDivisionChange}
              onClear={() => handleDivisionChange(null)}
            >
              <Label className="text-sm font-medium text-[#202124]">
                Division
              </Label>
              <Select.Trigger className="mt-1.5 min-h-11 border border-[#E7E2DE] bg-white">
                <Select.Value />
                {division ? <Select.ClearButton /> : null}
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
            </Select>
          </div>

          <div>
            <Select
              fullWidth
              variant="secondary"
              placeholder={division ? "Any district" : "Select division first"}
              isDisabled={!division}
              value={district}
              onChange={handleDistrictChange}
              onClear={() => handleDistrictChange(null)}
            >
              <Label className="text-sm font-medium text-[#202124]">
                District
              </Label>
              <Select.Trigger className="mt-1.5 min-h-11 border border-[#E7E2DE] bg-white">
                <Select.Value />
                {district ? <Select.ClearButton /> : null}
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
            </Select>
          </div>

          <div>
            <Select
              fullWidth
              variant="secondary"
              placeholder={district ? "Any upazila / thana" : "Select district first"}
              isDisabled={!district}
              value={upazila}
              onChange={(val) => {
                setUpazila(val);
                setFormError("");
              }}
              onClear={() => setUpazila(null)}
            >
              <Label className="text-sm font-medium text-[#202124]">
                Upazila / Thana
              </Label>
              <Select.Trigger className="mt-1.5 min-h-11 border border-[#E7E2DE] bg-white">
                <Select.Value />
                {upazila ? <Select.ClearButton /> : null}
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
            </Select>
          </div>

          <div className={compact ? "" : "sm:col-span-2 lg:col-span-2"}>
            <Select
              fullWidth
              variant="secondary"
              placeholder="All sample readiness labels"
              value={availability}
              onChange={(val) => {
                setAvailability(val);
                setFormError("");
              }}
              onClear={() => setAvailability(null)}
            >
              <Label className="text-sm font-medium text-[#202124]">
                Sample readiness filter (optional)
              </Label>
              <Select.Trigger className="mt-1.5 min-h-11 border border-[#E7E2DE] bg-white">
                <Select.Value />
                {availability ? <Select.ClearButton /> : null}
                <Select.Indicator />
              </Select.Trigger>
              <Select.Popover>
                <ListBox>
                  {AVAILABILITY_OPTIONS.map((opt) => (
                    <ListBox.Item key={opt.id} id={opt.id} textValue={opt.label}>
                      {opt.label}
                      <ListBox.ItemIndicator />
                    </ListBox.Item>
                  ))}
                </ListBox>
              </Select.Popover>
            </Select>
            {!compact ? (
              <p className="mt-1.5 text-xs text-[#71717A]">
                Filters donor-stated sample windows only — not live availability.
              </p>
            ) : null}
          </div>
        </div>

        {formError ? (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2 rounded-md border border-[#F3C5C5] bg-[#FEF2F2] px-3.5 py-2.5 text-sm text-[#B42318]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{formError}</span>
          </div>
        ) : null}

        <div className="mt-5 flex flex-col gap-3 border-t border-[#E7E2DE] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="submit"
              variant="primary"
              className="min-h-11 rounded-md bg-[#C62828] px-5 text-sm font-semibold text-white hover:bg-[#A61F24]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Search donors</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              onPress={() => {
                setFormError("");
                if (onApplyFilters) onApplyFilters({});
                router.push("/donors?all=1");
              }}
              className="min-h-11 rounded-md border border-[#E7E2DE] bg-white px-4 text-sm font-medium text-[#202124] hover:bg-[#FAF8F6]"
            >
              Browse all sample donors
            </Button>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-10 items-center gap-1.5 self-start text-sm font-medium text-[#52525B] hover:text-[#202124] sm:self-auto cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear filters</span>
          </button>
        </div>
      </form>
    </search>
  );
}
