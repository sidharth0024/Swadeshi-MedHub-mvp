export interface HealthCondition {
  id: string
  name: string
  category: string
  symptoms: string[]
  description: string
  commonCauses: string[]
  ayurvedicView: string
  recommendedProducts: number[] // Product IDs
}

export interface ConsultationQuestion {
  id: string
  type: "single" | "multiple" | "scale" | "text"
  question: string
  options?: string[]
  category: string
  weight: number
}

export interface ConsultationResponse {
  questionId: string
  answer: string | string[] | number
}

export interface ConsultationResult {
  id: string
  userId: string
  responses: ConsultationResponse[]
  recommendations: {
    conditions: HealthCondition[]
    products: number[]
    lifestyle: string[]
    dietary: string[]
    precautions: string[]
  }
  score: {
    vata: number
    pitta: number
    kapha: number
  }
  createdAt: Date
}

// Health conditions database
export const healthConditions: HealthCondition[] = [
  {
    id: "digestive-issues",
    name: "Digestive Issues",
    category: "Digestive Health",
    symptoms: ["Bloating", "Gas", "Indigestion", "Constipation", "Acidity"],
    description: "Common digestive problems affecting daily life and nutrient absorption.",
    commonCauses: ["Poor diet", "Stress", "Irregular eating", "Lack of fiber"],
    ayurvedicView: "Often caused by weakened Agni (digestive fire) and Vata imbalance.",
    recommendedProducts: [1, 2], // Triphala, Hingwashtak
  },
  {
    id: "respiratory-problems",
    name: "Respiratory Problems",
    category: "Respiratory Health",
    symptoms: ["Cough", "Cold", "Congestion", "Breathing difficulty", "Throat irritation"],
    description: "Issues affecting the respiratory system and breathing patterns.",
    commonCauses: ["Pollution", "Allergies", "Weather changes", "Weak immunity"],
    ayurvedicView: "Usually involves Kapha dosha imbalance affecting the respiratory channels.",
    recommendedProducts: [3], // Sitopaladi
  },
  {
    id: "stress-anxiety",
    name: "Stress & Anxiety",
    category: "Mental Health",
    symptoms: ["Restlessness", "Sleep issues", "Mental fatigue", "Worry", "Tension"],
    description: "Mental and emotional stress affecting overall well-being.",
    commonCauses: ["Work pressure", "Lifestyle", "Overthinking", "Lack of rest"],
    ayurvedicView: "Primarily a Vata dosha imbalance affecting the nervous system.",
    recommendedProducts: [5], // Ashwagandha
  },
  {
    id: "low-immunity",
    name: "Low Immunity",
    category: "Immunity",
    symptoms: ["Frequent illness", "Fatigue", "Slow recovery", "Weakness"],
    description: "Weakened immune system making one susceptible to infections.",
    commonCauses: ["Poor nutrition", "Stress", "Lack of sleep", "Sedentary lifestyle"],
    ayurvedicView: "Weakness of Ojas (vital essence) and overall constitutional imbalance.",
    recommendedProducts: [4, 10], // Chyawanprash, Tulsi Tea
  },
]

// Consultation questions
export const consultationQuestions: ConsultationQuestion[] = [
  // Basic Information
  {
    id: "age-group",
    type: "single",
    question: "What is your age group?",
    options: ["18-25", "26-35", "36-45", "46-55", "56-65", "65+"],
    category: "basic",
    weight: 1,
  },
  {
    id: "gender",
    type: "single",
    question: "What is your gender?",
    options: ["Male", "Female", "Other"],
    category: "basic",
    weight: 1,
  },
  {
    id: "activity-level",
    type: "single",
    question: "How would you describe your activity level?",
    options: ["Sedentary", "Lightly active", "Moderately active", "Very active"],
    category: "lifestyle",
    weight: 2,
  },

  // Current Health Issues
  {
    id: "primary-concern",
    type: "single",
    question: "What is your primary health concern?",
    options: [
      "Digestive issues",
      "Respiratory problems",
      "Stress and anxiety",
      "Low energy/fatigue",
      "Sleep problems",
      "Joint pain",
      "Skin issues",
      "Weight management",
      "General wellness",
    ],
    category: "health",
    weight: 5,
  },
  {
    id: "symptoms",
    type: "multiple",
    question: "Which symptoms are you currently experiencing? (Select all that apply)",
    options: [
      "Bloating or gas",
      "Constipation",
      "Acidity/heartburn",
      "Cough or cold",
      "Breathing difficulty",
      "Stress or anxiety",
      "Sleep disturbances",
      "Fatigue or weakness",
      "Joint pain or stiffness",
      "Skin problems",
      "Frequent infections",
      "Headaches",
      "Mood swings",
    ],
    category: "symptoms",
    weight: 4,
  },

  // Lifestyle Questions
  {
    id: "diet-type",
    type: "single",
    question: "What type of diet do you follow?",
    options: ["Vegetarian", "Non-vegetarian", "Vegan", "Mixed"],
    category: "lifestyle",
    weight: 2,
  },
  {
    id: "eating-habits",
    type: "multiple",
    question: "Which eating habits apply to you? (Select all that apply)",
    options: [
      "Irregular meal times",
      "Eating too fast",
      "Skipping meals",
      "Late night eating",
      "Overeating",
      "Eating while stressed",
      "Regular meal times",
      "Mindful eating",
    ],
    category: "lifestyle",
    weight: 3,
  },
  {
    id: "sleep-quality",
    type: "scale",
    question: "How would you rate your sleep quality? (1 = Very Poor, 5 = Excellent)",
    category: "lifestyle",
    weight: 3,
  },
  {
    id: "stress-level",
    type: "scale",
    question: "How would you rate your current stress level? (1 = Very Low, 5 = Very High)",
    category: "lifestyle",
    weight: 4,
  },

  // Ayurvedic Constitution Assessment
  {
    id: "body-type",
    type: "single",
    question: "Which body type best describes you?",
    options: ["Thin/lean build", "Medium build", "Heavy/large build"],
    category: "constitution",
    weight: 2,
  },
  {
    id: "digestion",
    type: "single",
    question: "How is your digestion generally?",
    options: ["Variable/irregular", "Strong/fast", "Slow but steady"],
    category: "constitution",
    weight: 3,
  },
  {
    id: "temperature-preference",
    type: "single",
    question: "What temperature do you prefer?",
    options: ["Warm weather/foods", "Cool weather/foods", "Moderate temperature"],
    category: "constitution",
    weight: 2,
  },
  {
    id: "mental-traits",
    type: "multiple",
    question: "Which mental traits describe you best? (Select all that apply)",
    options: [
      "Quick thinking",
      "Creative",
      "Anxious tendencies",
      "Focused",
      "Competitive",
      "Irritable when hungry",
      "Calm",
      "Patient",
      "Steady",
    ],
    category: "constitution",
    weight: 3,
  },
]

// Consultation analysis logic
export function analyzeConsultation(responses: ConsultationResponse[]): ConsultationResult["recommendations"] {
  const responseMap = new Map(responses.map((r) => [r.questionId, r.answer]))

  // Determine primary health concerns
  const primaryConcern = responseMap.get("primary-concern") as string
  const symptoms = (responseMap.get("symptoms") as string[]) || []

  // Match conditions based on responses
  const matchedConditions: HealthCondition[] = []
  const recommendedProducts: number[] = []

  // Simple matching logic (in a real app, this would be more sophisticated)
  if (
    primaryConcern?.includes("Digestive") ||
    symptoms.some((s) => s.includes("Bloating") || s.includes("Constipation"))
  ) {
    const condition = healthConditions.find((c) => c.id === "digestive-issues")
    if (condition) {
      matchedConditions.push(condition)
      recommendedProducts.push(...condition.recommendedProducts)
    }
  }

  if (primaryConcern?.includes("Respiratory") || symptoms.some((s) => s.includes("Cough") || s.includes("Breathing"))) {
    const condition = healthConditions.find((c) => c.id === "respiratory-problems")
    if (condition) {
      matchedConditions.push(condition)
      recommendedProducts.push(...condition.recommendedProducts)
    }
  }

  if (primaryConcern?.includes("Stress") || symptoms.some((s) => s.includes("Stress") || s.includes("Sleep"))) {
    const condition = healthConditions.find((c) => c.id === "stress-anxiety")
    if (condition) {
      matchedConditions.push(condition)
      recommendedProducts.push(...condition.recommendedProducts)
    }
  }

  if (primaryConcern?.includes("energy") || symptoms.some((s) => s.includes("Fatigue") || s.includes("infections"))) {
    const condition = healthConditions.find((c) => c.id === "low-immunity")
    if (condition) {
      matchedConditions.push(condition)
      recommendedProducts.push(...condition.recommendedProducts)
    }
  }

  // Generate lifestyle recommendations
  const lifestyle: string[] = []
  const dietary: string[] = []
  const precautions: string[] = []

  const stressLevel = responseMap.get("stress-level") as number
  const sleepQuality = responseMap.get("sleep-quality") as number
  const activityLevel = responseMap.get("activity-level") as string

  if (stressLevel >= 4) {
    lifestyle.push("Practice daily meditation or yoga")
    lifestyle.push("Ensure 7-8 hours of quality sleep")
    dietary.push("Avoid caffeine after 2 PM")
  }

  if (sleepQuality <= 2) {
    lifestyle.push("Maintain regular sleep schedule")
    lifestyle.push("Create a calming bedtime routine")
    dietary.push("Have light dinner 2-3 hours before bed")
  }

  if (activityLevel === "Sedentary") {
    lifestyle.push("Include 30 minutes of daily physical activity")
    lifestyle.push("Take regular breaks from sitting")
  }

  // General precautions
  precautions.push("Consult with a qualified Ayurvedic practitioner")
  precautions.push("Start with lower doses and monitor your response")
  precautions.push("Maintain consistency in taking medicines")

  return {
    conditions: matchedConditions,
    products: [...new Set(recommendedProducts)], // Remove duplicates
    lifestyle,
    dietary,
    precautions,
  }
}

// Calculate dosha scores based on responses
export function calculateDoshaScores(responses: ConsultationResponse[]): {
  vata: number
  pitta: number
  kapha: number
} {
  const responseMap = new Map(responses.map((r) => [r.questionId, r.answer]))

  let vata = 0,
    pitta = 0,
    kapha = 0

  // Body type scoring
  const bodyType = responseMap.get("body-type") as string
  if (bodyType === "Thin/lean build") vata += 3
  else if (bodyType === "Medium build") pitta += 3
  else if (bodyType === "Heavy/large build") kapha += 3

  // Digestion scoring
  const digestion = responseMap.get("digestion") as string
  if (digestion === "Variable/irregular") vata += 2
  else if (digestion === "Strong/fast") pitta += 2
  else if (digestion === "Slow but steady") kapha += 2

  // Temperature preference
  const tempPref = responseMap.get("temperature-preference") as string
  if (tempPref === "Warm weather/foods") vata += 2
  else if (tempPref === "Cool weather/foods") pitta += 2
  else if (tempPref === "Moderate temperature") kapha += 2

  // Mental traits
  const mentalTraits = (responseMap.get("mental-traits") as string[]) || []
  mentalTraits.forEach((trait) => {
    if (["Quick thinking", "Creative", "Anxious tendencies"].includes(trait)) vata += 1
    else if (["Focused", "Competitive", "Irritable when hungry"].includes(trait)) pitta += 1
    else if (["Calm", "Patient", "Steady"].includes(trait)) kapha += 1
  })

  // Normalize scores to percentages
  const total = vata + pitta + kapha
  if (total === 0) return { vata: 33, pitta: 33, kapha: 34 }

  return {
    vata: Math.round((vata / total) * 100),
    pitta: Math.round((pitta / total) * 100),
    kapha: Math.round((kapha / total) * 100),
  }
}
