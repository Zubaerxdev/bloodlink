export function filterAndRankSampleDonors(donors, filters = {}) {
  const { bloodGroup = "", division = "", district = "", upazila = "", availability = "" } = filters;

  const filtered = donors.filter((donor) => {
    if (bloodGroup && donor.bloodGroup !== bloodGroup) return false;
    if (division && donor.division !== division) return false;
    if (district && donor.district !== district) return false;
    if (upazila && donor.upazila !== upazila) return false;
    if (availability && donor.availabilityStatus !== availability) return false;
    return true;
  });

  const readinessWeight = {
    ready: 3,
    limited: 2,
    cooldown: 1,
  };

  return [...filtered].sort((a, b) => {
    const scoreA = readinessWeight[a.availabilityStatus] || 0;
    const scoreB = readinessWeight[b.availabilityStatus] || 0;
    if (scoreB !== scoreA) return scoreB - scoreA;
    return a.displayName.localeCompare(b.displayName);
  });
}

export function buildSampleBackupChain(allDonors, selectedDonor) {
  if (!selectedDonor) return [];

  const sameGroupOthers = allDonors.filter(
    (d) =>
      d.id !== selectedDonor.id &&
      d.bloodGroup === selectedDonor.bloodGroup &&
      d.availabilityStatus !== "cooldown"
  );

  const sameDivisionFallbacks = sameGroupOthers.filter(
    (d) => d.division === selectedDonor.division
  );
  const otherDivisionFallbacks = sameGroupOthers.filter(
    (d) => d.division !== selectedDonor.division
  );

  const orderedAlternatives = [...sameDivisionFallbacks, ...otherDivisionFallbacks].slice(0, 2);

  return [
    {
      role: "Primary Sample Match",
      stepNumber: 1,
      donor: selectedDonor,
      reason: `Matches ${selectedDonor.bloodGroup} in ${selectedDonor.upazila}, ${selectedDonor.district}.`,
    },
    ...orderedAlternatives.map((donor, idx) => ({
      role: `Backup Option ${idx + 1} (Sample)`,
      stepNumber: idx + 2,
      donor,
      reason:
        donor.division === selectedDonor.division
          ? `Same blood group (${donor.bloodGroup}) in ${donor.upazila}, ${donor.district} if Step ${idx + 1} cannot respond.`
          : `Same blood group (${donor.bloodGroup}) from nearby/regional sample pool (${donor.district}) as an illustrative fallback.`,
    })),
  ];
}

export function generateDemoReference() {
  const randomDigits = Math.floor(400 + Math.random() * 500);
  return `BL-DEMO-2026-${randomDigits}`;
}
