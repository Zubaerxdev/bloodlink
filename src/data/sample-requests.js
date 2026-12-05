export const SAMPLE_REQUESTS = [
  {
    reference: "BL-DEMO-2026-104",
    patientLabel: "Sample Patient (R. Karim)",
    bloodGroup: "O+",
    units: "2",
    hospitalName: "Dhaka City General Hospital (Sample)",
    location: "Dhanmondi, Dhaka",
    requiredWindow: "Illustrative: Today, 8:00 PM",
    contactPerson: "Sadia Karim (Sample)",
    maskedContact: "+880 17XX-000240",
    summaryStatus: "Illustrative: Potential donors shown in demo sequence",
    reviewFlag: {
      level: "clear",
      title: "Completeness check passed (sample)",
      description:
        "All core coordination fields (blood group, units, hospital, location, and contact person) are present in this sample record.",
    },
    timeline: [
      {
        id: "step-1",
        label: "Demo request created",
        detail:
          "Structured request details formatted locally for clear sharing (sample entry).",
        timeLabel: "Sample step 1",
        status: "completed",
      },
      {
        id: "step-2",
        label: "Verification pending (illustrative)",
        detail:
          "In a live system, a coordinator would confirm hospital ward details and contact readiness. No real verification occurs here.",
        timeLabel: "Sample step 2",
        status: "completed",
      },
      {
        id: "step-3",
        label: "Potential donors notified (demo only)",
        detail:
          "Illustrative display showing how primary and backup donor outreach could be ordered. Nobody has been contacted.",
        timeLabel: "Sample step 3",
        status: "current",
      },
      {
        id: "step-4",
        label: "Hospital handoff & closure (illustrative)",
        detail:
          "Future milestone once a family confirms blood arrangement at the facility.",
        timeLabel: "Sample step 4",
        status: "upcoming",
      },
    ],
  },
  {
    reference: "BL-DEMO-2026-209",
    patientLabel: "Sample Patient (N. Sultana)",
    bloodGroup: "B+",
    units: "1",
    hospitalName: "Bayview Community Medical Unit (Sample)",
    location: "Panchlaish, Chattogram",
    requiredWindow: "Illustrative: Tomorrow, 10:00 AM",
    contactPerson: "Tariq Mahmud (Sample)",
    maskedContact: "+880 18XX-000512",
    summaryStatus: "Illustrative: Queued for human review flag example",
    reviewFlag: {
      level: "warning",
      title: "Sample review flag: Potential duplicate pattern (for human review)",
      description:
        "A similar B+ request for this hospital was logged within 30 minutes. In BloodLink's design, flags only assist human reviewers—the system never blocks or declares a request fraudulent automatically.",
    },
    timeline: [
      {
        id: "step-1",
        label: "Demo request created",
        detail: "Sample emergency draft logged locally in browser view.",
        timeLabel: "Sample step 1",
        status: "completed",
      },
      {
        id: "step-2",
        label: "Human review flagged (illustrative)",
        detail:
          "Sample completeness & duplicate notice attached so a human volunteer can confirm whether two family members submitted the same case.",
        timeLabel: "Sample step 2",
        status: "current",
      },
      {
        id: "step-3",
        label: "Potential donors notified (demo only)",
        detail:
          "Held in preview state until a human coordinator confirms the entry (no real messages sent).",
        timeLabel: "Sample step 3",
        status: "upcoming",
      },
    ],
  },
  {
    reference: "BL-DEMO-2026-318",
    patientLabel: "Sample Patient (A. Rahman)",
    bloodGroup: "O-",
    units: "4",
    hospitalName: "Surma Care Teaching Hospital (Sample)",
    location: "Zindabazar, Sylhet",
    requiredWindow: "Illustrative: Scheduled surgery window",
    contactPerson: "Kamrul Hasan (Sample)",
    maskedContact: "+880 19XX-000819",
    summaryStatus: "Illustrative: High-unit review example",
    reviewFlag: {
      level: "warning",
      title: "Sample review flag: High unit count check (for human review)",
      description:
        "Requests above 3 units are highlighted in this sample interface so a coordinator can help coordinate staggered donor scheduling. No automated rejection happens.",
    },
    timeline: [
      {
        id: "step-1",
        label: "Demo request created",
        detail: "Scheduled surgical need captured with fictional sample details.",
        timeLabel: "Sample step 1",
        status: "completed",
      },
      {
        id: "step-2",
        label: "Verification pending (illustrative)",
        detail:
          "Sample note: coordinator confirms ward unit schedule before sharing.",
        timeLabel: "Sample step 2",
        status: "current",
      },
      {
        id: "step-3",
        label: "Backup chain prepared (demo only)",
        detail:
          "Illustrative multi-donor sequence prepared for staggered support. No donors contacted.",
        timeLabel: "Sample step 3",
        status: "upcoming",
      },
    ],
  },
];

export const VOICE_REQUEST_EXAMPLES = [
  {
    id: "voice-dhaka",
    label: "Dhaka O+ Surgery Example (Bangla)",
    banglaTranscript:
      "জরুরি ও পজিটিভ (O+) ২ ব্যাগ রক্ত লাগবে আজ রাত ৮টার মধ্যে। রোগীর নাম রফিকুল ইসলাম (নমুনা), ধানমন্ডি জেনারেল হাসপাতাল (নমুনা), ঢাকা। যোগাযোগ সাদিয়া করিম।",
    englishGloss:
      "Urgently need 2 bags of O+ blood by 8 PM today. Sample patient Rafiqul Islam at Dhanmondi General Hospital (Sample), Dhaka. Contact Sadia Karim.",
    extractedDraft: {
      patientName: "Rafiqul Islam (Sample)",
      bloodGroup: "O+",
      units: "2",
      hospitalName: "Dhanmondi General Hospital (Sample)",
      division: "Dhaka",
      district: "Dhaka",
      upazila: "Dhanmondi",
      requiredDateTime: "Today, 8:00 PM (Sample)",
      contactName: "Sadia Karim (Sample)",
      contactPhone: "+880 1700-000240",
      notes: "Populated from static Bangla voice-request example draft (demo only).",
    },
  },
  {
    id: "voice-ctg",
    label: "Chattogram B+ Thalassemia Example (Bangla)",
    banglaTranscript:
      "আগামীকাল সকাল ১০টায় পাঁচলাইশ মেডিকেল ইউনিটে (নমুনা) ১ ব্যাগ বি পজিটিভ (B+) রক্ত প্রয়োজন। নিয়মিত থ্যালাসেমিয়া সাপোর্ট। যোগাযোগ তারিক মাহমুদ।",
    englishGloss:
      "Need 1 bag of B+ blood tomorrow at 10 AM at Panchlaish Medical Unit (Sample) for scheduled thalassemia support. Contact Tariq Mahmud.",
    extractedDraft: {
      patientName: "Nadia Sultana (Sample)",
      bloodGroup: "B+",
      units: "1",
      hospitalName: "Panchlaish Medical Unit (Sample)",
      division: "Chattogram",
      district: "Chattogram",
      upazila: "Panchlaish",
      requiredDateTime: "Tomorrow, 10:00 AM (Sample)",
      contactName: "Tariq Mahmud (Sample)",
      contactPhone: "+880 1800-000512",
      notes: "Populated from static Bangla voice-request example draft (demo only).",
    },
  },
];
