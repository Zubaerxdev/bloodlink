export const SAMPLE_INSTITUTIONS = [
  {
    id: "hosp-1",
    name: "Dhaka Central Community Blood Bank (Sample)",
    type: "Sample Blood Bank Listing",
    division: "Dhaka",
    location: "Dhanmondi, Dhaka",
    helpDesk: "+880 2-XXXX-0101 (sample)",
    hours: "Sample hours: 24/7 Emergency Desk",
    services: ["Whole blood coordination", "Cross-match desk", "Component separation"],
    statusNote: "Illustrative example entry — no live inventory or verified partnership.",
  },
  {
    id: "hosp-2",
    name: "Panchlaish Metro Hospital Blood Unit (Sample)",
    type: "Sample Hospital Blood Unit",
    division: "Chattogram",
    location: "Panchlaish, Chattogram",
    helpDesk: "+880 31-XXXX-0204 (sample)",
    hours: "Sample hours: 8:00 AM – 10:00 PM",
    services: ["Ward transfusion desk", "Platelet coordination", "Donor screening desk"],
    statusNote: "Illustrative example entry — availability shown only when supplied in a live version.",
  },
  {
    id: "hosp-3",
    name: "Surma Voluntary Blood Coordination Center (Sample)",
    type: "Sample Community Blood Center",
    division: "Sylhet",
    location: "Zindabazar, Sylhet",
    helpDesk: "+880 821-XXXX-0309 (sample)",
    hours: "Sample hours: 9:00 AM – 9:00 PM",
    services: ["Donor guidance", "Thalassemia scheduling desk", "Storage information"],
    statusNote: "Illustrative example entry — fictional sample listing for prototype review.",
  },
  {
    id: "hosp-4",
    name: "Padma Regional Blood Support Desk (Sample)",
    type: "Sample Hospital Blood Bank",
    division: "Rajshahi",
    location: "Boalia, Rajshahi",
    helpDesk: "+880 721-XXXX-0412 (sample)",
    hours: "Sample hours: 24/7 On-Call Desk",
    services: ["Emergency cross-match", "Group screening", "Family guidance"],
    statusNote: "Illustrative example entry — no real hospital integration or stock claim.",
  },
];

export const THALASSEMIA_CIRCLE_SAMPLE = {
  circleName: "Dhanmondi Recurring Transfusion Circle (Sample Concept)",
  purpose:
    "Helps families managing recurring transfusion schedules coordinate with consenting repeat donors without repeatedly scrambling on social media every few weeks.",
  consentPrinciples: [
    "Opt-in only: donors choose whether to join a recurring support circle.",
    "No stored medical records: this prototype does not collect patient health histories.",
    "Respectful cadence: future reminders would honor standard donation rest intervals.",
    "Privacy first: patient and donor phone numbers remain masked until mutual consent.",
  ],
  sampleSlots: [
    {
      slot: "Primary Slot A (Sample)",
      bloodGroup: "B+",
      cadence: "Illustrative 16-week rotation",
      role: "Consent-based volunteer donor",
    },
    {
      slot: "Backup Slot B (Sample)",
      bloodGroup: "B+",
      cadence: "Illustrative staggered rotation",
      role: "Secondary volunteer cover",
    },
    {
      slot: "Coordinator Desk (Sample)",
      bloodGroup: "All groups",
      cadence: "Monthly schedule check-in",
      role: "Community volunteer liaison",
    },
  ],
};
