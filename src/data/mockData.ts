// Mizaaj States
export const mizaajStates = [
  { code: 1, nameEn: "Mizaj Imtizaj", nameUr: "مزاج امتزاج", primaryOrgan: "Uzlaat", secondaryOrgan: "Ghudad", tehreekOrgan: "Uzlaat", taskeenOrgan: "Ghudad" },
  { code: 2, nameEn: "Mizaj Asaabi", nameUr: "مزاج اعصابی", primaryOrgan: "Asaab", secondaryOrgan: "Ghudad", tehreekOrgan: "Asaab", taskeenOrgan: "Ghudad" },
  { code: 3, nameEn: "Mizaj Uzlati", nameUr: "مزاج عضلتی", primaryOrgan: "Uzlaat", secondaryOrgan: "Asaab", tehreekOrgan: "Uzlaat", taskeenOrgan: "Asaab" },
  { code: 4, nameEn: "Ghudi Uzlati", nameUr: "غدی عضلتی", primaryOrgan: "Ghudad", secondaryOrgan: "Uzlaat", tehreekOrgan: "Ghudad", taskeenOrgan: "Uzlaat" },
  { code: 5, nameEn: "Ghudi Asaabi", nameUr: "غدی اعصابی", primaryOrgan: "Ghudad", secondaryOrgan: "Asaab", tehreekOrgan: "Ghudad", taskeenOrgan: "Asaab" },
  { code: 6, nameEn: "Asaabi Uzlati", nameUr: "اعصابی عضلتی", primaryOrgan: "Asaab", secondaryOrgan: "Uzlaat", tehreekOrgan: "Asaab", taskeenOrgan: "Uzlaat" },
];

export const organNames: Record<string, { en: string; ur: string }> = {
  Asaab: { en: "Nervous", ur: "اعصاب" },
  Uzlaat: { en: "Muscular", ur: "عضلات" },
  Ghudad: { en: "Glandular", ur: "غدود" },
};

// Diseases
export const diseases = [
  { id: "D001", nameEn: "Hepatitis", nameUr: "یرقان", code: 5, organCategory: "Ghudad", confidence: 0.87, status: "Improved" },
  { id: "D002", nameEn: "Gastritis", nameUr: "سوزش معدہ", code: 3, organCategory: "Uzlaat", confidence: 0.72, status: "Stable" },
  { id: "D003", nameEn: "Anemia", nameUr: "خون کی کمی", code: 6, organCategory: "Asaab", confidence: 0.65, status: "Improved" },
  { id: "D004", nameEn: "Fatigue Syndrome", nameUr: "تھکاوت syndrome", code: 2, organCategory: "Asaab", confidence: 0.58, status: "Stable" },
  { id: "D005", nameEn: "Jaundice", nameUr: "پیلیہ", code: 4, organCategory: "Ghudad", confidence: 0.91, status: "Improved" },
  { id: "D006", nameEn: "Chronic Constipation", nameUr: "مزید قبض", code: 1, organCategory: "Uzlaat", confidence: 0.63, status: "Ongoing" },
  { id: "D007", nameEn: "Insomnia", nameUr: "بے خوابی", code: 2, organCategory: "Asaab", confidence: 0.78, status: "Stable" },
  { id: "D008", nameEn: "Thyroid Imbalance", nameUr: "تھائرائیڈ", code: 5, organCategory: "Ghudad", confidence: 0.82, status: "Improved" },
];

// Medicines
export const medicines = [
  {
    id: "M001",
    nameEn: "Asaabi Ghudi Mulyan",
    nameUr: "اعصابی غدی ملین",
    code: 5,
    organTarget: "Asaab",
    amount: "5-7 g",
    frequency: "Twice daily",
    timing: "After meals",
    duration: "3 weeks",
    status: "Active",
    contraindications: "Not recommended during pregnancy or for patients with severe hepatic conditions.",
    formula: [
      { nameEn: "Asgand", nameUr: "اسگند", qty: "120g" },
      { nameEn: "Satawar", nameUr: "ستاور", qty: "80g" },
      { nameEn: "Mako-Khushk", nameUr: "مako خشک", qty: "60g" },
      { nameEn: "Gul Surkh", nameUr: "گل سرخ", qty: "40g" },
    ],
    preparation: [
      { stepEn: "Grind all dried ingredients into a fine powder.", stepUr: "تمام خشک اجزاء کو باریک پاؤڈر میں پیس لیں۔" },
      { stepEn: "Sieve the powder twice to ensure even texture.", stepUr: "پاؤڈر کو دو بار چھان لیں تاکہ ایکسا بناوٹ ہو۔" },
      { stepEn: "Store in an airtight glass jar away from sunlight.", stepUr: "دھوپ سے دور ایک ہوادوز شیشے کے برتن میں محفوظ کریں۔" },
    ],
  },
  {
    id: "M002",
    nameEn: "Ghudi Uzlati Mulyan",
    nameUr: "غدی عضلتی ملین",
    code: 4,
    organTarget: "Ghudad",
    amount: "3-5 g",
    frequency: "Once daily",
    timing: "Morning",
    duration: "2 weeks",
    status: "Active",
    contraindications: "Avoid in acute inflammatory conditions.",
    formula: [
      { nameEn: "Amla", nameUr: "آملہ", qty: "100g" },
      { nameEn: "Bahera", nameUr: "بہیرہ", qty: "80g" },
    ],
    preparation: [
      { stepEn: "Grind ingredients separately.", stepUr: "اجزاء کو الگ الگ پیس لیں۔" },
      { stepEn: "Mix in equal proportions.", stepUr: "مساوی مقدار میں مکس کریں۔" },
    ],
  },
  {
    id: "M003",
    nameEn: "Mufrad Syrup",
    nameUr: "مفرد شربت",
    code: 5,
    organTarget: "Liver",
    amount: "1 tbsp",
    frequency: "Once daily",
    timing: "After breakfast",
    duration: "7 days",
    status: "Active",
    contraindications: "Not for diabetic patients without consultation.",
    formula: [
      { nameEn: "Unnab", nameUr: "عناب", qty: "50g" },
      { nameEn: "Kasni", nameUr: "کاسنی", qty: "30g" },
    ],
    preparation: [{ stepEn: "Boil in water, reduce to syrup consistency.", stepUr: "پانی میں ابالیں، شربت کی کثافت تک کم کریں۔" }],
  },
  {
    id: "M004",
    nameEn: "Herbal Capsule",
    nameUr: "جڑی بوٹی کی کیپسول",
    code: 5,
    organTarget: "Stomach",
    amount: "2 capsules",
    frequency: "Daily",
    timing: "After lunch",
    duration: "14 days",
    status: "Active",
    contraindications: "Take with food only.",
    formula: [{ nameEn: "Mixed herbs", nameUr: "مخلوط جڑی بوٹیاں", qty: "500mg each" }],
    preparation: [{ stepEn: "Take 2 capsules with meals.", stepUr: "کھانے کے ساتھ 2 کیپسول لیں۔" }],
  },
  {
    id: "M005",
    nameEn: "Digestive Tea",
    nameUr: "ہاضمہ چائے",
    code: 3,
    organTarget: "Stomach",
    amount: "1 cup",
    frequency: "Daily",
    timing: "Before sleep",
    duration: "30 days",
    status: "Active",
    contraindications: "Avoid on empty stomach.",
    formula: [
      { nameEn: "Saunf", nameUr: "سونف", qty: "5g" },
      { nameEn: "Jeera", nameUr: "جیرا", qty: "3g" },
    ],
    preparation: [{ stepEn: "Steep in hot water for 5 minutes.", stepUr: "گرم پانی میں 5 منٹ کے لیے ڈبوئیں۔" }],
  },
];

// Symptoms by body region
export const symptoms = [
  // General
  { id: "S001", nameEn: "Fever", nameUr: "بخار", category: "General", severity: 0 },
  { id: "S002", nameEn: "Fatigue", nameUr: "تھکاوت", category: "General", severity: 0 },
  { id: "S003", nameEn: "Weakness", nameUr: "کمزوری", category: "General", severity: 0 },
  { id: "S004", nameEn: "Weight Loss", nameUr: "وزن میں کمی", category: "General", severity: 0 },
  // Skin
  { id: "S005", nameEn: "Yellow Urine", nameUr: "پیلا پیشاب", category: "Excretory", severity: 0 },
  { id: "S006", nameEn: "Jaundice", nameUr: "یرقان", category: "Skin", severity: 0 },
  { id: "S007", nameEn: "Itching", nameUr: "خارش", category: "Skin", severity: 0 },
  { id: "S008", nameEn: "Skin Rashes", nameUr: "جھری", category: "Skin", severity: 0 },
  // Digestive
  { id: "S009", nameEn: "Nausea", nameUr: "متلی", category: "Digestive", severity: 0 },
  { id: "S010", nameEn: "Loss of Appetite", nameUr: "بھوک نہیں لگنا", category: "Digestive", severity: 0 },
  { id: "S011", nameEn: "Abdominal Pain", nameUr: "پیٹ کا درد", category: "Digestive", severity: 0 },
  { id: "S012", nameEn: "Constipation", nameUr: "قبض", category: "Digestive", severity: 0 },
  // Nervous
  { id: "S013", nameEn: "Headache", nameUr: "سر درد", category: "Nervous", severity: 0 },
  { id: "S014", nameEn: "Dizziness", nameUr: "چکر", category: "Nervous", severity: 0 },
  { id: "S015", nameEn: "Insomnia", nameUr: "بے خوابی", category: "Nervous", severity: 0 },
  { id: "S016", nameEn: "Anxiety", nameUr: "پریشانی", category: "Nervous", severity: 0 },
  // Respiratory
  { id: "S017", nameEn: "Cough", nameUr: "کھانسی", category: "Respiratory", severity: 0 },
  { id: "S018", nameEn: "Shortness of Breath", nameUr: "سانس کی تکلیف", category: "Respiratory", severity: 0 },
  // Urinary
  { id: "S019", nameEn: "Burning Urination", nameUr: "پیشاب میں جلن", category: "Urinary", severity: 0 },
  { id: "S020", nameEn: "Frequent Urination", nameUr: "بار بار پیشاب آنا", category: "Urinary", severity: 0 },
  // Muscular
  { id: "S021", nameEn: "Joint Pain", nameUr: "جوڑوں کا درد", category: "Muscular", severity: 0 },
  { id: "S022", nameEn: "Muscle Cramps", nameUr: "پٹھوں میں کھچاؤ", category: "Muscular", severity: 0 },
  // Other
  { id: "S023", nameEn: "Excessive Thirst", nameUr: "بہت زیادہ پیاس", category: "General", severity: 0 },
  { id: "S024", nameEn: "Mood Swings", nameUr: "مزاج کی تبدیلی", category: "Nervous", severity: 0 },
  { id: "S025", nameEn: "Hair Loss", nameUr: "بالوں کا گرنا", category: "Skin", severity: 0 },
  { id: "S026", nameEn: "Dry Mouth", nameUr: "منہ کا خشک ہونا", category: "General", severity: 0 },
];

// Patient Diagnosis Sessions
export const diagnosisSessions = [
  {
    id: "DS001",
    date: "12 Jun 2026",
    diseaseNameEn: "Hepatitis",
    diseaseNameUr: "یرقان",
    currentCode: 4,
    nextCode: 5,
    confidence: 0.87,
    status: "Improved",
    primaryOrgan: "Liver",
    medicine: medicines[0],
    dietRecommended: ["Pumpkin", "Barley", "Pomegranate"],
    dietAvoid: ["Meat", "Fried foods", "Spicy foods"],
    organStatus: [
      { organ: "Liver", status: "Active" },
      { organ: "Stomach", status: "Watch" },
      { organ: "Nervous System", status: "Stable" },
    ],
  },
  {
    id: "DS002",
    date: "03 May 2026",
    diseaseNameEn: "Ghudi Asaabi",
    diseaseNameUr: "غدی اعصابی",
    currentCode: 5,
    nextCode: 6,
    confidence: 0.79,
    status: "Stable",
    primaryOrgan: "Ghudad",
    medicine: medicines[1],
    dietRecommended: ["Dates", "Honey", "Milk"],
    dietAvoid: ["Cold drinks", "Sour foods"],
    organStatus: [
      { organ: "Glandular", status: "Active" },
      { organ: "Nervous", status: "Improving" },
    ],
  },
  {
    id: "DS003",
    date: "18 Feb 2026",
    diseaseNameEn: "Mizaj Imtizaj",
    diseaseNameUr: "مزاج امتزاج",
    currentCode: 3,
    nextCode: 4,
    confidence: 0.91,
    status: "Improved",
    primaryOrgan: "Uzlaat",
    medicine: medicines[4],
    dietRecommended: ["Rice", "Yogurt", "Banana"],
    dietAvoid: ["Legumes", "Heavy meals"],
    organStatus: [
      { organ: "Muscular", status: "Stable" },
      { organ: "Glandular", status: "Watch" },
    ],
  },
  {
    id: "DS004",
    date: "09 Jan 2026",
    diseaseNameEn: "Fatigue",
    diseaseNameUr: "تھکان",
    currentCode: 2,
    nextCode: 3,
    confidence: 0.65,
    status: "Stable",
    primaryOrgan: "Asaab",
    medicine: medicines[2],
    dietRecommended: ["Almonds", "Figs", "Warm milk"],
    dietAvoid: ["Caffeine", "Processed foods"],
    organStatus: [
      { organ: "Nervous", status: "Active" },
      { organ: "Muscular", status: "Stable" },
    ],
  },
  {
    id: "DS005",
    date: "15 Nov 2025",
    diseaseNameEn: "Anemia",
    diseaseNameUr: "خون کی کمی",
    currentCode: 6,
    nextCode: 1,
    confidence: 0.72,
    status: "Improved",
    primaryOrgan: "Asaab",
    medicine: medicines[3],
    dietRecommended: ["Beetroot", "Spinach", "Pomegranate"],
    dietAvoid: ["Tea with meals", "Dairy with iron"],
    organStatus: [
      { organ: "Blood", status: "Improving" },
      { organ: "Nervous", status: "Stable" },
    ],
  },
  {
    id: "DS006",
    date: "02 Oct 2025",
    diseaseNameEn: "Chronic Constipation",
    diseaseNameUr: "مزید قبض",
    currentCode: 1,
    nextCode: 2,
    confidence: 0.63,
    status: "Ongoing",
    primaryOrgan: "Uzlaat",
    medicine: medicines[4],
    dietRecommended: ["Prunes", "Fiber-rich foods", "Warm water"],
    dietAvoid: ["White bread", "Rice", "Cheese"],
    organStatus: [
      { organ: "Digestive", status: "Active" },
      { organ: "Muscular", status: "Watch" },
    ],
  },
];

// Admin Patient Records
export const adminPatients = [
  { id: "PT-1842", name: "Muhammad Bilal", code: 5, sessions: 24, lastDiagnosis: "Hepatitis", status: "Active" },
  { id: "PT-1088", name: "Ayesha Khan", code: 4, sessions: 18, lastDiagnosis: "Gastritis", status: "Active" },
  { id: "PT-1121", name: "Ali Hassan", code: 6, sessions: 31, lastDiagnosis: "Anemia", status: "Active" },
  { id: "PT-1164", name: "Fatima Zahra", code: 3, sessions: 12, lastDiagnosis: "Fatigue", status: "Active" },
  { id: "PT-1180", name: "Hassan Raza", code: 5, sessions: 27, lastDiagnosis: "Jaundice", status: "Active" },
  { id: "PT-1203", name: "Zainab Ali", code: 2, sessions: 15, lastDiagnosis: "Insomnia", status: "Active" },
  { id: "PT-1227", name: "Omar Farooq", code: 1, sessions: 8, lastDiagnosis: "Constipation", status: "Active" },
  { id: "PT-1251", name: "Sara Ahmad", code: 4, sessions: 42, lastDiagnosis: "Thyroid", status: "Active" },
];

// ML Model Versions
export const mlModelVersions = [
  { version: "v2.3", accuracy: 0.942, f1Score: 0.938, trainingRecords: 73, trainedAt: "13 Jun 2026", deployed: true },
  { version: "v2.2", accuracy: 0.931, f1Score: 0.925, trainingRecords: 58, trainedAt: "28 May 2026", deployed: false },
  { version: "v2.1", accuracy: 0.918, f1Score: 0.912, trainingRecords: 51, trainedAt: "10 May 2026", deployed: false },
  { version: "v2.0", accuracy: 0.905, f1Score: 0.898, trainingRecords: 50, trainedAt: "22 Apr 2026", deployed: false },
  { version: "v1.9", accuracy: 0.887, f1Score: 0.879, trainingRecords: 43, trainedAt: "05 Apr 2026", deployed: false },
];

// System Activity
export const systemActivity = [
  { id: 1, message: "System health check passed and ML model endpoint responded normally.", time: "2 min ago", type: "info" },
  { id: 2, message: "Dr. Hamid searched patient PT-1042 and opened history timeline.", time: "14 min ago", type: "user" },
  { id: 3, message: "Medicine formula updated for Asaabi Ghudi Mulyan.", time: "41 min ago", type: "update" },
  { id: 4, message: "ML model accuracy recalibrated to 94.2% after validation batch.", time: "1 hr ago", type: "ml" },
  { id: 5, message: "New patient registered: PT-1252 — Ahmad Raza.", time: "2 hr ago", type: "user" },
  { id: 6, message: "Automated follow-up email sent to 12 patients.", time: "3 hr ago", type: "system" },
  { id: 7, message: "Disease 'Chronic Fatigue' approved by Dr. Hamid.", time: "5 hr ago", type: "update" },
  { id: 8, message: "Database backup completed successfully.", time: "6 hr ago", type: "system" },
];

// System Logs
export const systemLogs = [
  { id: 1, timestamp: "2026-06-16 14:32:15", level: "INFO", source: "auth", message: "User login successful: muhammad.bilal@example.com", user: "muhammad.bilal" },
  { id: 2, timestamp: "2026-06-16 14:30:08", level: "INFO", source: "diagnosis", message: "Phase A completed: Mizaaj Code 5 identified", user: "muhammad.bilal" },
  { id: 3, timestamp: "2026-06-16 14:28:45", level: "INFO", source: "diagnosis", message: "Diagnosis session DS007 created", user: "muhammad.bilal" },
  { id: 4, timestamp: "2026-06-16 13:15:22", level: "WARNING", source: "ml", message: "ML model inference took 850ms (threshold: 800ms)", user: "system" },
  { id: 5, timestamp: "2026-06-16 12:45:00", level: "INFO", source: "followup", message: "Follow-up email dispatched to 12 patients", user: "system" },
  { id: 6, timestamp: "2026-06-16 11:20:18", level: "ERROR", source: "auth", message: "Failed login attempt: invalid credentials", user: "unknown" },
  { id: 7, timestamp: "2026-06-16 10:05:33", level: "INFO", source: "admin", message: "Disease D009 approved by dr.hamid", user: "dr.hamid" },
  { id: 8, timestamp: "2026-06-16 09:45:12", level: "INFO", source: "admin", message: "Medicine M006 added to database", user: "dr.hamid" },
  { id: 9, timestamp: "2026-06-16 08:30:00", level: "INFO", source: "retrain", message: "Nightly retraining completed. No deployment.", user: "system" },
  { id: 10, timestamp: "2026-06-16 07:15:45", level: "WARNING", source: "rate-limiter", message: "Rate limit approached: 18/20 requests", user: "pt-1180" },
  { id: 11, timestamp: "2026-06-16 06:00:00", level: "INFO", source: "backup", message: "Daily database backup completed", user: "system" },
  { id: 12, timestamp: "2026-06-15 23:45:10", level: "ERROR", source: "neo4j", message: "Connection timeout to Neo4j Aura", user: "system" },
  { id: 13, timestamp: "2026-06-15 22:30:00", level: "INFO", source: "followup", message: "Follow-up response recorded: PT-1121", user: "ali.hassan" },
  { id: 14, timestamp: "2026-06-15 20:15:30", level: "INFO", source: "diagnosis", message: "Hybrid combiner: High Agreement (Code 4)", user: "fatima.zahra" },
  { id: 15, timestamp: "2026-06-15 18:00:00", level: "INFO", source: "system", message: "System health check: All services operational", user: "system" },
];

// Diet Plan Data
export const dietPlanData = {
  progress: 72,
  meals: [
    { nameEn: "Breakfast", nameUr: "ناشتہ", time: "9:00 AM", items: "Oat porridge, dates, and warm milk", itemsUr: "دلیہ، کھجور، اور گرم دودھ" },
    { nameEn: "Lunch", nameUr: "دوپہر کا کھانا", time: "1:30 PM", items: "Light vegetable soup with brown rice", itemsUr: "سبزیوں کا ہلکا سوپ بھورے چاولوں کے ساتھ" },
    { nameEn: "Dinner", nameUr: "رات کا کھانا", time: "7:30 PM", items: "Steamed vegetables and herbal tea", itemsUr: "بھاپ والی سبزیاں اور جڑی بوٹی کی چائے" },
  ],
  medicines: [
    { nameEn: "Mufrad Syrup", nameUr: "مفرد شربت", dosage: "1 tablespoon after breakfast", dosageUr: "ناشتے کے بعد 1 چمچ", timing: "Morning", adherence: true },
    { nameEn: "Herbal Capsule", nameUr: "جڑی بوٹی کی کیپسول", dosage: "2 capsules after lunch", dosageUr: "دوپہر کے کھانے کے بعد 2 کیپسول", timing: "Daily", adherence: true },
    { nameEn: "Digestive Tea", nameUr: "ہاضمہ چائے", dosage: "1 cup before sleep", dosageUr: "سونے سے پہلے 1 کپ", timing: "Night", adherence: false },
  ],
};

// Nabz options
export const nabzOptions = {
  speed: ["Fast", "Normal", "Slow"],
  strength: ["Strong", "Normal", "Weak"],
  quality: ["Hard", "Regular", "Irreg."],
  depth: ["Superficial", "Normal", "Deep"],
  length: ["Short", "Normal", "Long"],
  volume: ["Small", "Normal", "Large"],
};

// Boul options
export const boulOptions = {
  color: [
    { value: "White", color: "#F5F5F0" },
    { value: "Yellow", color: "#E9D44D" },
    { value: "Dk Yellow", color: "#C4A72E" },
    { value: "Red", color: "#C0392B" },
    { value: "Dark", color: "#3E2723" },
  ],
  clarity: ["Clear", "Cloudy", "Turbid"],
  quantity: ["Excessive", "Normal", "Reduced"],
  smell: ["Normal", "Foul", "Sweet"],
  foam: ["Yes", "No"],
};

// Zaban options
export const zabanOptions = {
  color: ["Pink", "White-coated", "Yellow-coated", "Red", "Dark"],
  moisture: ["Wet", "Dry", "Normal"],
  coating: ["None", "Thin", "Thick"],
};
