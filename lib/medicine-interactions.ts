export interface MedicineInteraction {
  medicine1: string
  medicine2: string
  severity: "mild" | "moderate" | "severe"
  description: string
  recommendation: string
}

export interface DosageInfo {
  productId: string
  productName: string
  ageGroup: string
  weight?: string
  condition: string
  dosage: string
  frequency: string
  duration: string
  instructions: string
  precautions: string[]
}

// Mock medicine interactions database
export const medicineInteractions: MedicineInteraction[] = [
  {
    medicine1: "Ashwagandha",
    medicine2: "Blood Pressure Medication",
    severity: "moderate",
    description: "Ashwagandha may lower blood pressure and could enhance the effects of blood pressure medications.",
    recommendation: "Monitor blood pressure closely and consult your doctor before combining these medicines.",
  },
  {
    medicine1: "Turmeric",
    medicine2: "Blood Thinners",
    severity: "moderate",
    description:
      "Turmeric has blood-thinning properties and may increase the risk of bleeding when combined with anticoagulants.",
    recommendation: "Avoid taking turmeric supplements if you're on blood thinners without medical supervision.",
  },
  {
    medicine1: "Brahmi",
    medicine2: "Sedatives",
    severity: "mild",
    description: "Brahmi may enhance the sedative effects of sleep medications or anxiety drugs.",
    recommendation: "Use caution and start with lower doses. Monitor for excessive drowsiness.",
  },
  {
    medicine1: "Triphala",
    medicine2: "Diabetes Medication",
    severity: "mild",
    description: "Triphala may affect blood sugar levels and could interact with diabetes medications.",
    recommendation: "Monitor blood sugar levels regularly and adjust medication as needed with doctor's guidance.",
  },
]

// Mock dosage calculator database
export const dosageDatabase: DosageInfo[] = [
  {
    productId: "1",
    productName: "Ashwagandha Powder",
    ageGroup: "Adults (18-65)",
    condition: "Stress & Anxiety",
    dosage: "3-6 grams",
    frequency: "Twice daily",
    duration: "4-8 weeks",
    instructions: "Mix with warm milk or water. Take on empty stomach or 30 minutes before meals.",
    precautions: ["Avoid during pregnancy", "May cause drowsiness", "Consult doctor if on blood pressure medication"],
  },
  {
    productId: "1",
    productName: "Ashwagandha Powder",
    ageGroup: "Elderly (65+)",
    condition: "General Wellness",
    dosage: "1-3 grams",
    frequency: "Once daily",
    duration: "Continuous use",
    instructions: "Start with smaller dose and gradually increase. Take with food to avoid stomach upset.",
    precautions: ["Monitor blood pressure", "Start with lowest dose", "Regular health checkups recommended"],
  },
  {
    productId: "2",
    productName: "Triphala Tablets",
    ageGroup: "Adults (18-65)",
    condition: "Digestive Health",
    dosage: "1-2 tablets",
    frequency: "Before bedtime",
    duration: "3-6 months",
    instructions: "Take with warm water 2 hours after dinner. Start with 1 tablet for first week.",
    precautions: ["May cause loose stools initially", "Avoid during pregnancy", "Take away from other medications"],
  },
]

export function checkMedicineInteractions(medicines: string[]): MedicineInteraction[] {
  const interactions: MedicineInteraction[] = []

  for (let i = 0; i < medicines.length; i++) {
    for (let j = i + 1; j < medicines.length; j++) {
      const interaction = medicineInteractions.find(
        (int) =>
          (int.medicine1.toLowerCase().includes(medicines[i].toLowerCase()) &&
            int.medicine2.toLowerCase().includes(medicines[j].toLowerCase())) ||
          (int.medicine1.toLowerCase().includes(medicines[j].toLowerCase()) &&
            int.medicine2.toLowerCase().includes(medicines[i].toLowerCase())),
      )

      if (interaction) {
        interactions.push(interaction)
      }
    }
  }

  return interactions
}

export function calculateDosage(productId: string, age: number, weight: number, condition: string): DosageInfo | null {
  const ageGroup = age < 18 ? "Children" : age > 65 ? "Elderly (65+)" : "Adults (18-65)"

  const dosageInfo = dosageDatabase.find(
    (info) =>
      info.productId === productId &&
      info.ageGroup === ageGroup &&
      info.condition.toLowerCase().includes(condition.toLowerCase()),
  )

  return dosageInfo || null
}
