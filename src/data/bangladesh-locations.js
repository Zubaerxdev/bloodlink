export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export const BANGLADESH_LOCATIONS = {
  Dhaka: {
    Dhaka: ["Dhanmondi", "Mirpur", "Uttara", "Mohammadpur", "Motijheel"],
    Gazipur: ["Gazipur Sadar", "Tongi", "Kaliakoir"],
    Narayanganj: ["Narayanganj Sadar", "Fatullah", "Rupganj"],
  },
  Chattogram: {
    Chattogram: ["Panchlaish", "Agrabad", "Halishahar", "Kotwali"],
    "Cox's Bazar": ["Cox's Bazar Sadar", "Teknaf", "Chakaria"],
    Cumilla: ["Cumilla Sadar", "Daudkandi"],
  },
  Sylhet: {
    Sylhet: ["Sylhet Sadar", "Zindabazar", "Amberkhana"],
    Moulvibazar: ["Moulvibazar Sadar", "Sreemangal"],
  },
  Rajshahi: {
    Rajshahi: ["Boalia", "Motihar", "Shah Makhdum"],
    Bogura: ["Bogura Sadar", "Sherpur"],
  },
  Khulna: {
    Khulna: ["Sonadanga", "Khalishpur", "Daulatpur"],
    Jashore: ["Jashore Sadar", "Benapole"],
  },
  Barishal: {
    Barishal: ["Barishal Sadar", "Rupatali"],
  },
  Rangpur: {
    Rangpur: ["Rangpur Sadar", "Modern Mor"],
  },
  Mymensingh: {
    Mymensingh: ["Mymensingh Sadar", "Charpara"],
  },
};

export const DIVISIONS = Object.keys(BANGLADESH_LOCATIONS);

export function getDistrictsForDivision(division) {
  if (!division || !BANGLADESH_LOCATIONS[division]) return [];
  return Object.keys(BANGLADESH_LOCATIONS[division]);
}

export function getUpazilasForDistrict(division, district) {
  if (
    !division ||
    !district ||
    !BANGLADESH_LOCATIONS[division] ||
    !BANGLADESH_LOCATIONS[division][district]
  ) {
    return [];
  }
  return BANGLADESH_LOCATIONS[division][district];
}
