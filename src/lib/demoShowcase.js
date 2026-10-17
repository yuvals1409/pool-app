/**
 * Read-only portfolio showcase mock client (`?demo=admin`).
 *
 * Serves realistic swim-school CRM data in memory and blocks all mutations
 * so external reviewers (recruiters / hiring managers) can explore the full
 * Admin workspace without touching the production database or real PII.
 */

const DEMO_STORAGE_KEY = "pool-app-demo-admin";

export function isDemoAdminMode() {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  const param = params.get("demo");
  if (param === "admin" || param === "1" || param === "true") {
    try {
      sessionStorage.setItem(DEMO_STORAGE_KEY, "1");
    } catch {
      // ignore storage errors
    }
    return true;
  }
  if (param === "0" || param === "off") {
    try {
      sessionStorage.removeItem(DEMO_STORAGE_KEY);
    } catch {
      // ignore
    }
    return false;
  }
  try {
    return sessionStorage.getItem(DEMO_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function exitDemoAdminMode() {
  try {
    sessionStorage.removeItem(DEMO_STORAGE_KEY);
  } catch {
    // ignore
  }
  if (typeof window !== "undefined") {
    const url = new URL(window.location.href);
    url.searchParams.delete("demo");
    window.location.href = url.toString();
  }
}

export const DEMO_ADMIN_USER = {
  id: "demo-admin-0000-0000-000000000001",
  email: "demo.admin@demo.streamline",
  user_metadata: { full_name: "יובל סקג׳יו (דמו מנהל)" },
};

export const DEMO_ADMIN_PROFILE = {
  id: DEMO_ADMIN_USER.id,
  email: DEMO_ADMIN_USER.email,
  full_name: "יובל סקג׳יו (מנהל — מצב הדגמה)",
  role: "admin",
  status: "approved",
  avatar_url: null,
  hired_at: "2024-09-01",
};

function isoDateOffset(daysOffset = 0) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().slice(0, 10);
}

const TODAY = isoDateOffset(0);

const DEMO_SEASONS = [
  {
    id: "season-2025-26",
    name: "עונה שנתית 2025/26",
    start_date: "2025-09-01",
    end_date: "2026-08-31",
    active: true,
    kind: "annual",
    summer_planning_enabled: true,
  },
  {
    id: "season-2026-27",
    name: "עונה שנתית 2026/27 (בתכנון)",
    start_date: "2026-09-01",
    end_date: "2027-06-30",
    active: false,
    kind: "annual",
    summer_planning_enabled: false,
  },
];

const DEMO_TEMPLATES = [
  { id: "tpl-annual", code: "annual_section", name: "חוג שנתי" },
  { id: "tpl-summer", code: "summer_course", name: "קורס קיץ" },
  { id: "tpl-private", code: "private_lesson", name: "שיעור פרטי" },
  { id: "tpl-assess", code: "swim_assessment", name: "מבדק שחייה" },
];

const DEMO_INSTRUCTORS = [
  {
    id: "inst-1",
    email: "maya@demo.streamline",
    full_name: "מאיה לוי",
    role: "instructor",
    status: "approved",
    hired_at: "2023-09-01",
  },
  {
    id: "inst-2",
    email: "omer@demo.streamline",
    full_name: "עומר כץ",
    role: "instructor",
    status: "approved",
    hired_at: "2024-03-15",
  },
  {
    id: "inst-3",
    email: "dana@demo.streamline",
    full_name: "דנה ברק",
    role: "instructor",
    status: "approved",
    hired_at: "2024-10-01",
  },
  {
    id: "inst-4",
    email: "noa@demo.streamline",
    full_name: "נועה שאול",
    role: "instructor",
    status: "approved",
    hired_at: "2025-01-10",
  },
];

const DEMO_PROFILES = [
  DEMO_ADMIN_PROFILE,
  ...DEMO_INSTRUCTORS,
  {
    id: "office-1",
    email: "office@demo.streamline",
    full_name: "רונית כהן (משרד)",
    role: "office",
    status: "approved",
    hired_at: "2024-01-01",
  },
  {
    id: "guard-1",
    email: "guard@demo.streamline",
    full_name: "אבי מזרחי (שומר)",
    role: "guard",
    status: "approved",
    hired_at: "2025-05-01",
  },
];

const DEMO_PRODUCTS = [
  {
    id: "prod-1",
    season_id: "season-2025-26",
    template_id: "tpl-annual",
    name: "מתחילים א׳ — דולפינים",
    day_of_week: 1,
    start_time: "16:00:00",
    end_time: "16:45:00",
    instructor_id: "inst-1",
    instructor_name: "מאיה לוי",
    capacity: 8,
    level: 1,
    level_label: "מתחילים",
    target_audience: "כיתות א׳–ב׳",
    gender: "mixed",
    price: 2550,
    schedule_pattern: null,
    product_templates: { code: "annual_section" },
    season: { active: true },
  },
  {
    id: "prod-2",
    season_id: "season-2025-26",
    template_id: "tpl-annual",
    name: "מתקדמים — כרישים",
    day_of_week: 2,
    start_time: "17:00:00",
    end_time: "17:45:00",
    instructor_id: "inst-2",
    instructor_name: "עומר כץ",
    capacity: 10,
    level: 3,
    level_label: "מתקדמים",
    target_audience: "כיתות ג׳–ד׳",
    gender: "mixed",
    price: 2550,
    schedule_pattern: null,
    product_templates: { code: "annual_section" },
    season: { active: true },
  },
  {
    id: "prod-3",
    season_id: "season-2025-26",
    template_id: "tpl-annual",
    name: "שיפור סגנון — נבחרת צעירה",
    day_of_week: 4,
    start_time: "16:30:00",
    end_time: "17:15:00",
    instructor_id: "inst-3",
    instructor_name: "דנה ברק",
    capacity: 10,
    level: 4,
    level_label: "נבחרת",
    target_audience: "כיתות ה׳–ו׳",
    gender: "mixed",
    price: 2550,
    schedule_pattern: null,
    product_templates: { code: "annual_section" },
    season: { active: true },
  },
  {
    id: "prod-4",
    season_id: "season-2025-26",
    template_id: "tpl-summer",
    name: "קורס קיץ אינטנסיבי — מחזור יולי",
    day_of_week: 0,
    start_time: "15:00:00",
    end_time: "15:45:00",
    instructor_id: "inst-4",
    instructor_name: "נועה שאול",
    capacity: 8,
    level: 1,
    level_label: "הסתגלות למים",
    target_audience: "גילאי 5–7",
    gender: "mixed",
    price: 1380,
    schedule_pattern: { days: [0, 2, 4], total_sessions: 12 },
    product_templates: { code: "summer_course" },
    season: { active: true },
  },
];

const DEMO_FAMILIES = [
  {
    id: "fam-1",
    parent_name: "טל כהן",
    phone: "054-8123390",
    email: "tal.cohen@example.com",
    created_at: "2025-09-02T10:00:00Z",
    is_shareholder: false,
    participants: [
      {
        id: "part-1",
        family_id: "fam-1",
        full_name: "יואב כהן",
        birth_date: "2018-04-12",
        gender: "male",
        grade: "ב׳",
        external_client_id: "C-1042",
        created_at: "2025-09-02T10:00:00Z",
        first_enrolled_at: "2024-09-01",
        membership_tier: "subscriber",
        enrollments: [
          {
            id: "enr-1",
            participant_id: "part-1",
            product_id: "prod-1",
            payment_status: "paid",
            valid_from: "2025-09-01",
            valid_until: "2026-08-31",
            active: true,
            created_at: "2025-09-02T10:00:00Z",
            product: DEMO_PRODUCTS[0],
          },
        ],
      },
      {
        id: "part-2",
        family_id: "fam-1",
        full_name: "מאיה כהן",
        birth_date: "2016-08-21",
        gender: "female",
        grade: "ד׳",
        external_client_id: "C-1043",
        created_at: "2025-09-02T10:00:00Z",
        first_enrolled_at: "2023-09-01",
        membership_tier: "subscriber",
        enrollments: [
          {
            id: "enr-2",
            participant_id: "part-2",
            product_id: "prod-2",
            payment_status: "paid",
            valid_from: "2025-09-01",
            valid_until: "2026-08-31",
            active: true,
            created_at: "2025-09-02T10:00:00Z",
            product: DEMO_PRODUCTS[1],
          },
        ],
      },
    ],
  },
  {
    id: "fam-2",
    parent_name: "סיון פרץ",
    phone: "050-3397741",
    email: "sivan.p@example.com",
    created_at: "2025-09-10T14:20:00Z",
    is_shareholder: true,
    participants: [
      {
        id: "part-3",
        family_id: "fam-2",
        full_name: "אדם פרץ",
        birth_date: "2015-11-03",
        gender: "male",
        grade: "ה׳",
        external_client_id: "C-1088",
        created_at: "2025-09-10T14:20:00Z",
        first_enrolled_at: "2023-09-01",
        membership_tier: "shareholder",
        enrollments: [
          {
            id: "enr-3",
            participant_id: "part-3",
            product_id: "prod-3",
            payment_status: "paid",
            valid_from: "2025-09-01",
            valid_until: "2026-08-31",
            active: true,
            created_at: "2025-09-10T14:20:00Z",
            product: DEMO_PRODUCTS[2],
          },
        ],
      },
    ],
  },
  {
    id: "fam-3",
    parent_name: "רוני מור",
    phone: "052-4471185",
    email: "roni.mor@example.com",
    created_at: "2025-10-05T09:15:00Z",
    is_shareholder: false,
    participants: [
      {
        id: "part-4",
        family_id: "fam-3",
        full_name: "ליאה מור",
        birth_date: "2019-02-17",
        gender: "female",
        grade: "א׳",
        external_client_id: "C-1104",
        created_at: "2025-10-05T09:15:00Z",
        first_enrolled_at: "2025-10-05",
        membership_tier: "external",
        enrollments: [
          {
            id: "enr-4",
            participant_id: "part-4",
            product_id: "prod-1",
            payment_status: "unpaid",
            valid_from: "2025-10-05",
            valid_until: "2026-08-31",
            active: true,
            created_at: "2025-10-05T09:15:00Z",
            product: DEMO_PRODUCTS[0],
          },
        ],
      },
    ],
  },
  {
    id: "fam-4",
    parent_name: "עידו אברהם",
    phone: "050-6648810",
    email: "ido.av@example.com",
    created_at: "2025-11-12T16:40:00Z",
    is_shareholder: false,
    participants: [
      {
        id: "part-5",
        family_id: "fam-4",
        full_name: "רוני אברהם",
        birth_date: "2017-06-30",
        gender: "female",
        grade: "ג׳",
        external_client_id: "C-1152",
        created_at: "2025-11-12T16:40:00Z",
        first_enrolled_at: "2024-09-01",
        membership_tier: "subscriber",
        enrollments: [
          {
            id: "enr-5",
            participant_id: "part-5",
            product_id: "prod-2",
            payment_status: "paid",
            valid_from: "2025-09-01",
            valid_until: "2026-08-31",
            active: true,
            created_at: "2025-11-12T16:40:00Z",
            product: DEMO_PRODUCTS[1],
          },
        ],
      },
    ],
  },
  {
    id: "fam-5",
    parent_name: "גדי שטרן",
    phone: "053-2215567",
    email: "gadi.stern@example.com",
    created_at: "2026-01-18T11:00:00Z",
    is_shareholder: false,
    participants: [
      {
        id: "part-6",
        family_id: "fam-5",
        full_name: "איתן שטרן",
        birth_date: "2020-01-09",
        gender: "male",
        grade: "גן",
        external_client_id: "C-1190",
        created_at: "2026-01-18T11:00:00Z",
        first_enrolled_at: "2026-01-18",
        membership_tier: "external",
        enrollments: [
          {
            id: "enr-6",
            participant_id: "part-6",
            product_id: "prod-4",
            payment_status: "paid",
            valid_from: "2026-07-01",
            valid_until: "2026-07-31",
            active: true,
            created_at: "2026-01-18T11:00:00Z",
            product: DEMO_PRODUCTS[3],
          },
        ],
      },
    ],
  },
];

const DEMO_PARTICIPANTS = DEMO_FAMILIES.flatMap((fam) =>
  fam.participants.map((p) => ({
    ...p,
    family: { id: fam.id, phone: fam.phone, parent_name: fam.parent_name, email: fam.email },
  })),
);

const DEMO_ENROLLMENTS = DEMO_PARTICIPANTS.flatMap((p) =>
  (p.enrollments || []).map((e) => ({
    ...e,
    participant: {
      id: p.id,
      full_name: p.full_name,
      birth_date: p.birth_date,
      gender: p.gender,
      grade: p.grade,
      family: p.family,
    },
  })),
);

const DEMO_LESSONS = [
  {
    id: "les-1",
    qr_token: "demo-qr-1",
    child_name: "יואב כהן",
    lesson_date: isoDateOffset(0),
    start_time: "15:00:00",
    end_time: "15:30:00",
    instructor_id: "inst-1",
    instructor_name: "מאיה לוי",
    parent_phone: "054-8123390",
    payment_status: "paid",
    used: false,
    cancelled: false,
    participant_id: "part-1",
    price: 180,
  },
  {
    id: "les-2",
    qr_token: "demo-qr-2",
    child_name: "אדם פרץ",
    lesson_date: isoDateOffset(1),
    start_time: "16:30:00",
    end_time: "17:00:00",
    instructor_id: "inst-2",
    instructor_name: "עומר כץ",
    parent_phone: "050-3397741",
    payment_status: "paid",
    used: false,
    cancelled: false,
    participant_id: "part-3",
    price: 180,
  },
  {
    id: "les-3",
    qr_token: "demo-qr-3",
    child_name: "רוני אברהם",
    lesson_date: isoDateOffset(2),
    start_time: "17:30:00",
    end_time: "18:00:00",
    instructor_id: "inst-3",
    instructor_name: "דנה ברק",
    parent_phone: "050-6648810",
    payment_status: "paid",
    used: false,
    cancelled: false,
    participant_id: "part-5",
    price: 180,
  },
];

const DEMO_SCHEDULED_SESSIONS = [
  {
    id: "sess-1",
    product_id: "prod-1",
    session_date: isoDateOffset(0),
    start_time: "16:00:00",
    end_time: "16:45:00",
    status: "scheduled",
    session_instructor_overrides: [],
    products: DEMO_PRODUCTS[0],
    product: DEMO_PRODUCTS[0],
  },
  {
    id: "sess-2",
    product_id: "prod-2",
    session_date: isoDateOffset(1),
    start_time: "17:00:00",
    end_time: "17:45:00",
    status: "scheduled",
    session_instructor_overrides: [],
    products: DEMO_PRODUCTS[1],
    product: DEMO_PRODUCTS[1],
  },
  {
    id: "sess-3",
    product_id: "prod-3",
    session_date: isoDateOffset(3),
    start_time: "16:30:00",
    end_time: "17:15:00",
    status: "scheduled",
    session_instructor_overrides: [],
    products: DEMO_PRODUCTS[2],
    product: DEMO_PRODUCTS[2],
  },
];

const DEMO_ASSESSMENT_SLOTS = [
  {
    id: "slot-1",
    slot_date: isoDateOffset(2),
    start_time: "16:00:00",
    capacity: 8,
    enrolled_count: 6,
    active: true,
    session_id: "sess-assess-1",
  },
  {
    id: "slot-2",
    slot_date: isoDateOffset(5),
    start_time: "17:00:00",
    capacity: 8,
    enrolled_count: 4,
    active: true,
    session_id: "sess-assess-2",
  },
];

const DEMO_ASSESSMENT_LEADS = [
  {
    id: "lead-1",
    slot_id: "slot-1",
    child_age: 7,
    status: "registered_assessment",
    source: "instagram",
    notes: "מעוניינים בחוג שנתי פעמיים בשבוע",
    created_at: "2026-06-10T09:00:00Z",
    assessment_result: "pending",
    slot: DEMO_ASSESSMENT_SLOTS[0],
    participant: { full_name: "נועם לוי", family: { phone: "054-9912233", parent_name: "דוד לוי" } },
    enrollment: { id: "enr-lead-1", payment_status: "waived", active: true },
  },
  {
    id: "lead-2",
    slot_id: "slot-1",
    child_age: 6,
    status: "passed",
    source: "recommendation",
    notes: "עברה מבדק בהצלחה — הותאמה לרמת דולפינים",
    created_at: "2026-06-08T11:30:00Z",
    assessment_result: "passed",
    slot: DEMO_ASSESSMENT_SLOTS[0],
    participant: { full_name: "שירה דוב", family: { phone: "052-7710093", parent_name: "ליאת דוב" } },
    enrollment: { id: "enr-lead-2", payment_status: "waived", active: true },
  },
  {
    id: "lead-3",
    slot_id: null,
    child_age: 8,
    status: "call",
    source: "website",
    notes: "לחזור להורה לתיאום מועד מבדק",
    created_at: "2026-06-14T15:10:00Z",
    assessment_result: "pending",
    slot: null,
    participant: { full_name: "גיל שמש", family: { phone: "050-8834412", parent_name: "ענת שמש" } },
    enrollment: null,
  },
];

const DEMO_ALERTS = [
  {
    id: "alert-1",
    alert_type: "consecutive_absences",
    severity: "warn",
    title: "3 היעדרויות ברצף — ליאה מור (מתחילים א׳ — דולפינים)",
    payload: { participant_id: "part-4" },
    created_at: `${isoDateOffset(-1)}T18:00:00Z`,
    acknowledged_at: null,
  },
  {
    id: "alert-2",
    alert_type: "unpaid_active_enrollment",
    severity: "critical",
    title: "הרשמה פעילה ללא הסדרת תשלום — ליאה מור (052-4471185)",
    payload: { participant_id: "part-4" },
    created_at: `${isoDateOffset(-2)}T10:30:00Z`,
    acknowledged_at: null,
  },
  {
    id: "alert-3",
    alert_type: "high_occupancy",
    severity: "info",
    title: "קבוצת מתקדמים — כרישים הגיעה ל-90% תפוסה",
    payload: {},
    created_at: `${isoDateOffset(-3)}T08:15:00Z`,
    acknowledged_at: null,
  },
];

const DEMO_SHEET_RUNS = [
  {
    id: "sync-1",
    sheet_tab: "יוני",
    direction: "both",
    status: "ok",
    started_at: `${isoDateOffset(0)}T07:00:00Z`,
    finished_at: `${isoDateOffset(0)}T07:00:04Z`,
    rows_in: 24,
    rows_out: 212,
    errors: [],
  },
  {
    id: "sync-2",
    sheet_tab: "מאי",
    direction: "both",
    status: "ok",
    started_at: `${isoDateOffset(-2)}T07:00:00Z`,
    finished_at: `${isoDateOffset(-2)}T07:00:03Z`,
    rows_in: 12,
    rows_out: 208,
    errors: [],
  },
];

const DEMO_PRICE_ITEMS = [
  { version_id: "pl-v1", product_code: "swim_course_12", tier: "external", amount: 1380 },
  { version_id: "pl-v1", product_code: "swim_course_12", tier: "subscriber", amount: 1180 },
  { version_id: "pl-v1", product_code: "swim_course_12", tier: "shareholder", amount: 1050 },
  { version_id: "pl-v1", product_code: "annual_monthly_1x", tier: "external", amount: 255 },
  { version_id: "pl-v1", product_code: "annual_monthly_1x", tier: "subscriber", amount: 225 },
  { version_id: "pl-v1", product_code: "annual_monthly_1x", tier: "shareholder", amount: 205 },
  { version_id: "pl-v1", product_code: "annual_monthly_2x", tier: "external", amount: 420 },
  { version_id: "pl-v1", product_code: "annual_monthly_2x", tier: "subscriber", amount: 380 },
  { version_id: "pl-v1", product_code: "annual_monthly_2x", tier: "shareholder", amount: 350 },
  { version_id: "pl-v1", product_code: "private_single", tier: "external", amount: 180 },
  { version_id: "pl-v1", product_code: "private_single", tier: "subscriber", amount: 160 },
  { version_id: "pl-v1", product_code: "private_single", tier: "shareholder", amount: 150 },
  { version_id: "pl-v1", product_code: "private_5pack", tier: "external", amount: 850 },
  { version_id: "pl-v1", product_code: "private_5pack", tier: "subscriber", amount: 775 },
  { version_id: "pl-v1", product_code: "private_5pack", tier: "shareholder", amount: 725 },
  { version_id: "pl-v1", product_code: "private_double", tier: "external", amount: 260 },
  { version_id: "pl-v1", product_code: "private_double", tier: "subscriber", amount: 230 },
  { version_id: "pl-v1", product_code: "private_double", tier: "shareholder", amount: 210 },
  { version_id: "pl-v1", product_code: "private_10pack", tier: "external", amount: 1600 },
  { version_id: "pl-v1", product_code: "private_10pack", tier: "subscriber", amount: 1450 },
  { version_id: "pl-v1", product_code: "private_10pack", tier: "shareholder", amount: 1350 },
  { version_id: "pl-v1", product_code: "adult_style_improvement", tier: "external", amount: 280 },
  { version_id: "pl-v1", product_code: "adult_style_improvement", tier: "subscriber", amount: 240 },
  { version_id: "pl-v1", product_code: "adult_style_improvement", tier: "shareholder", amount: 220 },
];

const TABLE_DATA = {
  seasons: DEMO_SEASONS,
  product_templates: DEMO_TEMPLATES,
  profiles: DEMO_PROFILES,
  role_assignments: DEMO_PROFILES.map((p) => ({ email: p.email, role: p.role })),
  products: DEMO_PRODUCTS,
  families: DEMO_FAMILIES,
  participants: DEMO_PARTICIPANTS,
  enrollments: DEMO_ENROLLMENTS,
  lessons: DEMO_LESSONS,
  scheduled_sessions: DEMO_SCHEDULED_SESSIONS,
  assessment_slots: DEMO_ASSESSMENT_SLOTS,
  assessment_leads: DEMO_ASSESSMENT_LEADS,
  operational_alerts: DEMO_ALERTS,
  sheet_sync_runs: DEMO_SHEET_RUNS,
  price_list_items: DEMO_PRICE_ITEMS,
  waitlist_entries: [
    {
      id: "wl-1",
      phone: "052-4471185",
      family_id: "fam-3",
      child_name: "ליאה מור",
      parent_name: "רוני מור",
      target_type: "product",
      target_id: "prod-2",
      status: "waiting",
      created_at: "2026-06-01T10:00:00Z",
    },
  ],
  participant_season_intents: [
    { participant_id: "part-1", season_id: "season-2026-27", intent: "confirmed" },
    { participant_id: "part-2", season_id: "season-2026-27", intent: "confirmed" },
    { participant_id: "part-3", season_id: "season-2026-27", intent: "confirmed" },
  ],
  target_audience_options: [
    { kind: "grade", label: "כיתות א׳–ב׳" },
    { kind: "grade", label: "כיתות ג׳–ד׳" },
    { kind: "grade", label: "כיתות ה׳–ו׳" },
    { kind: "age", label: "גילאי 5–7" },
  ],
  makeup_bookings: [
    {
      id: "mk-1",
      status: "scheduled",
      notes: "השלמה בגין מחלה",
      target_session: {
        id: "sess-1",
        session_date: TODAY,
        start_time: "16:00:00",
        end_time: "16:45:00",
        product: { name: "מתחילים א׳ — דולפינים" },
      },
      enrollment: {
        participant: { full_name: "רוני אברהם" },
      },
    },
  ],
  lead_follow_up_tasks: [
    {
      id: "task-1",
      lead_id: "lead-3",
      title: "לחזור לענת שמש לתיאום שעת מבדק",
      due_date: TODAY,
      completed_at: null,
      created_at: "2026-06-14T15:15:00Z",
    },
  ],
  access_passes: [],
  access_logs: [],
};

/** @param {string} fnName */
function handleDemoRpc(fnName) {
  switch (fnName) {
    case "get_school_overview_kpis":
      return {
        active_students: 212,
        active_groups: 28,
        active_instructors: 8,
        occupancy_pct: 89,
        new_this_month: 19,
        churned_this_month: 3,
        active_private_lessons: 42,
        enrolled_seats: 250,
        total_capacity: 280,
      };
    case "get_occupancy_trend":
      return [
        { week_start: "2026-05-10", occupancy_pct: 81 },
        { week_start: "2026-05-17", occupancy_pct: 84 },
        { week_start: "2026-05-24", occupancy_pct: 85 },
        { week_start: "2026-05-31", occupancy_pct: 87 },
        { week_start: "2026-06-07", occupancy_pct: 88 },
        { week_start: "2026-06-14", occupancy_pct: 89 },
      ];
    case "get_school_health_score":
      return {
        score: 92,
        color: "green",
        occupancy_pct: 89,
        new_count: 19,
        churn_count: 3,
      };
    case "get_student_demographics":
      return {
        by_gender: [
          { gender: "male", cnt: 112 },
          { gender: "female", cnt: 100 },
        ],
        by_grade: [
          { grade: "גן", cnt: 28 },
          { grade: "א׳", cnt: 46 },
          { grade: "ב׳", cnt: 44 },
          { grade: "ג׳", cnt: 38 },
          { grade: "ד׳", cnt: 32 },
          { grade: "ה׳–ו׳", cnt: 24 },
        ],
        by_tenure: [
          { bucket: "שנה ראשונה", cnt: 84 },
          { bucket: "שנה שנייה", cnt: 76 },
          { bucket: "3+ שנים", cnt: 52 },
        ],
      };
    case "get_dashboard_summary":
      return {
        total_sessions: 148,
        attendance_rate: 91,
        scan_marks: 412,
        instructor_marks: 468,
        unpaid_enrollments: 6,
      };
    case "get_attendance_by_week":
      return [
        { week_start: "2026-05-17", attendance_rate: 88 },
        { week_start: "2026-05-24", attendance_rate: 90 },
        { week_start: "2026-05-31", attendance_rate: 89 },
        { week_start: "2026-06-07", attendance_rate: 92 },
        { week_start: "2026-06-14", attendance_rate: 91 },
      ];
    case "get_attendance_by_product":
      return [
        { product_name: "מתחילים א׳ — דולפינים", present_count: 68, absent_count: 6 },
        { product_name: "מתקדמים — כרישים", present_count: 82, absent_count: 5 },
        { product_name: "שיפור סגנון — נבחרת צעירה", present_count: 74, absent_count: 8 },
        { product_name: "קורס קיץ אינטנסיבי", present_count: 54, absent_count: 4 },
      ];
    case "get_attendance_by_instructor":
      return [
        { instructor_name: "מאיה לוי", present_count: 110, absent_count: 8, attendance_rate: 93 },
        { instructor_name: "עומר כץ", present_count: 96, absent_count: 7, attendance_rate: 93 },
        { instructor_name: "דנה ברק", present_count: 88, absent_count: 9, attendance_rate: 91 },
        { instructor_name: "נועה שאול", present_count: 72, absent_count: 8, attendance_rate: 90 },
      ];
    case "get_scan_vs_attendance":
      return [
        { week_start: "2026-05-24", expected: 120, scanned: 104, instructor_marked: 112, scan_rate_pct: 87, attendance_rate_pct: 93 },
        { week_start: "2026-05-31", expected: 124, scanned: 110, instructor_marked: 115, scan_rate_pct: 89, attendance_rate_pct: 93 },
        { week_start: "2026-06-07", expected: 128, scanned: 116, instructor_marked: 120, scan_rate_pct: 91, attendance_rate_pct: 94 },
        { week_start: "2026-06-14", expected: 128, scanned: 118, instructor_marked: 121, scan_rate_pct: 92, attendance_rate_pct: 95 },
      ];
    case "get_revenue_by_season":
      return [
        {
          season_name: "עונה שנתית 2025/26",
          paid_count: 244,
          unpaid_count: 6,
          waived_count: 4,
          gross_revenue: 622200,
          potential_revenue: 637500,
        },
        {
          season_name: "קיץ 2026",
          paid_count: 38,
          unpaid_count: 4,
          waived_count: 0,
          gross_revenue: 52440,
          potential_revenue: 57960,
        },
      ];
    case "get_enrollment_stats":
      return [
        { payment_status: "paid", count: 244 },
        { payment_status: "unpaid", count: 6 },
        { payment_status: "waived", count: 4 },
      ];
    case "get_assessment_conversion_funnel":
    case "get_assessment_funnel":
      return {
        registered: 64,
        passed: 52,
        failed: 6,
        summer_enrolled: 22,
        class_enrolled: 38,
        pass_rate: 90,
        summer_conversion: 42,
        class_conversion: 73,
      };
    case "get_revenue_breakdown":
      return {
        total_revenue: 674640,
        paying_customers: 212,
        avg_revenue_per_customer: 3182,
        by_domain: [
          { domain: "annual_section", paid_count: 244, revenue: 561000 },
          { domain: "private_lesson", paid_count: 340, revenue: 61200 },
          { domain: "summer_course", paid_count: 38, revenue: 52440 },
        ],
        monthly: [
          { month_start: "2026-01-01", revenue: 98500 },
          { month_start: "2026-02-01", revenue: 104200 },
          { month_start: "2026-03-01", revenue: 112000 },
          { month_start: "2026-04-01", revenue: 115800 },
          { month_start: "2026-05-01", revenue: 120400 },
          { month_start: "2026-06-01", revenue: 123740 },
        ],
      };
    case "get_revenue_forecast":
      return {
        confirmed_revenue: 184500,
        expected_renewals: 142000,
        total_forecast: 326500,
        by_month: [
          { month_start: "2026-07-01", confirmed: 68500, potential: 42000 },
          { month_start: "2026-08-01", confirmed: 62000, potential: 48000 },
          { month_start: "2026-09-01", confirmed: 54000, potential: 52000 },
        ],
      };
    case "get_operations_daily":
      return [
        {
          session_id: "sess-1",
          start_time: "16:00:00",
          product_name: "מתחילים א׳ — דולפינים",
          instructor_name: "מאיה לוי",
          is_substitute: false,
          enrolled: 8,
          capacity: 8,
          fill_status: "full",
        },
        {
          session_id: "sess-2",
          start_time: "17:00:00",
          product_name: "מתקדמים — כרישים",
          instructor_name: "עומר כץ",
          is_substitute: false,
          enrolled: 9,
          capacity: 10,
          fill_status: "high",
        },
        {
          session_id: "sess-3",
          start_time: "17:45:00",
          product_name: "שיפור סגנון — נבחרת צעירה",
          instructor_name: "דנה ברק",
          is_substitute: true,
          enrolled: 7,
          capacity: 10,
          fill_status: "normal",
        },
      ];
    case "get_marketing_funnel":
      return {
        leads: 86,
        assessed: 68,
        passed: 61,
        enrolled_annual: 49,
        conversion_assessed: 79,
        conversion_enrolled: 72,
        by_source: [
          { source: "recommendation", cnt: 34 },
          { source: "instagram", cnt: 24 },
          { source: "website", cnt: 16 },
          { source: "facebook", cnt: 8 },
          { source: "signage", cnt: 4 },
        ],
      };
    case "get_instructor_analytics":
      return [
        {
          instructor_id: "inst-1",
          instructor_name: "מאיה לוי",
          hired_at: "2023-09-01",
          active_groups: 8,
          active_students: 64,
          attendance_rate: 94,
          revenue_generated: 163200,
        },
        {
          instructor_id: "inst-2",
          instructor_name: "עומר כץ",
          hired_at: "2024-03-15",
          active_groups: 7,
          active_students: 58,
          attendance_rate: 93,
          revenue_generated: 147900,
        },
        {
          instructor_id: "inst-3",
          instructor_name: "דנה ברק",
          hired_at: "2024-10-01",
          active_groups: 7,
          active_students: 52,
          attendance_rate: 91,
          revenue_generated: 132600,
        },
        {
          instructor_id: "inst-4",
          instructor_name: "נועה שאול",
          hired_at: "2025-01-10",
          active_groups: 6,
          active_students: 38,
          attendance_rate: 90,
          revenue_generated: 96900,
        },
      ];
    case "get_instructor_payroll_summary":
      return [
        {
          instructor_id: "inst-1",
          instructor_name: "מאיה לוי",
          total_hours: 42.5,
          total_pay: 5380,
          missing_rates: false,
          by_template: [
            { template_code: "annual_section", session_count: 32, total_hours: 24, rate_per_hour: 120, total_pay: 2880 },
            { template_code: "private_lesson", session_count: 37, total_hours: 18.5, rate_per_hour: 135, total_pay: 2500 },
          ],
        },
        {
          instructor_id: "inst-2",
          instructor_name: "עומר כץ",
          total_hours: 36,
          total_pay: 4320,
          missing_rates: false,
          by_template: [
            { template_code: "annual_section", session_count: 28, total_hours: 21, rate_per_hour: 115, total_pay: 2415 },
            { template_code: "private_lesson", session_count: 30, total_hours: 15, rate_per_hour: 127, total_pay: 1905 },
          ],
        },
      ];
    case "get_instructor_work_sessions":
      return [
        {
          session_id: "sess-1",
          session_date: TODAY,
          start_time: "16:00:00",
          title: "מתחילים א׳ — דולפינים",
          template_code: "annual_section",
          duration_hours: 0.75,
          pay_amount: 90,
        },
        {
          session_id: "les-1",
          session_date: TODAY,
          start_time: "15:00:00",
          title: "יואב כהן (פרטי)",
          template_code: "private_lesson",
          duration_hours: 0.5,
          pay_amount: 67.5,
        },
      ];
    case "list_instructor_pay_rates":
      return [
        { template_code: "annual_section", rate_per_hour: 120 },
        { template_code: "private_lesson", rate_per_hour: 135 },
        { template_code: "summer_course", rate_per_hour: 125 },
        { template_code: "swim_assessment", rate_per_hour: 110 },
      ];
    case "list_price_list_versions":
      return [
        { id: "pl-v1", label: "מחירון תשפ״ו — 2025/26", effective_from: "2025-09-01" },
      ];
    case "get_active_price_list":
      return {
        version: { id: "pl-v1", label: "מחירון תשפ״ו — 2025/26", effective_from: "2025-09-01" },
        items: DEMO_PRICE_ITEMS,
      };
    case "list_utilization_report":
      return [
        {
          enrollment_id: "enr-4",
          child_name: "ליאה מור",
          parent_phone: "052-4471185",
          product_name: "מתחילים א׳ — דולפינים",
          template_code: "annual_section",
          entitled: 12,
          utilized: 9,
          shortfall: 3,
          makeup_scheduled: 1,
        },
        {
          enrollment_id: "enr-5",
          child_name: "רוני אברהם",
          parent_phone: "050-6648810",
          product_name: "מתקדמים — כרישים",
          template_code: "annual_section",
          entitled: 12,
          utilized: 11,
          shortfall: 1,
          makeup_scheduled: 1,
        },
      ];
    case "get_enrollment_utilization":
      return {
        entitled: 12,
        utilized: 9,
        shortfall: 3,
        sessions: [
          {
            session_id: "sess-1",
            attendee_id: "att-1",
            session_date: isoDateOffset(-7),
            start_time: "16:00:00",
            product_name: "מתחילים א׳ — דולפינים",
            attendance_status: "present",
            is_makeup: false,
          },
          {
            session_id: "sess-2",
            attendee_id: "att-2",
            session_date: isoDateOffset(-14),
            start_time: "16:00:00",
            product_name: "מתחילים א׳ — דולפינים",
            attendance_status: "absent",
            is_makeup: false,
          },
        ],
      };
    case "list_attendance_history":
      return [
        {
          id: "att-ev-1",
          session_date: TODAY,
          start_time: "16:00:00",
          participant_name: "יואב כהן",
          product_name: "מתחילים א׳ — דולפינים",
          template_code: "annual_section",
          status: "present",
          source: "guard_scan",
          notes: "נסרק בשער הכניסה",
        },
        {
          id: "att-ev-2",
          session_date: TODAY,
          start_time: "17:00:00",
          participant_name: "מאיה כהן",
          product_name: "מתקדמים — כרישים",
          template_code: "annual_section",
          status: "present",
          source: "instructor",
          notes: "",
        },
        {
          id: "att-ev-3",
          session_date: isoDateOffset(-1),
          start_time: "16:00:00",
          participant_name: "ליאה מור",
          product_name: "מתחילים א׳ — דולפינים",
          template_code: "annual_section",
          status: "absent",
          source: "instructor",
          notes: "חיסור שלישי ברצף",
        },
      ];
    case "get_attendance_summary":
      return [
        { entity_id: "part-1", label: "יואב כהן", present_count: 22, absent_count: 1, total_marks: 23, attendance_rate: 96 },
        { entity_id: "part-2", label: "מאיה כהן", present_count: 21, absent_count: 2, total_marks: 23, attendance_rate: 91 },
        { entity_id: "part-3", label: "אדם פרץ", present_count: 20, absent_count: 2, total_marks: 22, attendance_rate: 91 },
        { entity_id: "part-4", label: "ליאה מור", present_count: 14, absent_count: 6, total_marks: 20, attendance_rate: 70 },
      ];
    case "list_due_lead_tasks":
      return [
        {
          task_id: "task-1",
          lead_id: "lead-3",
          title: "לחזור לענת שמש לתיאום שעת מבדק",
          child_name: "גיל שמש",
          parent_phone: "050-8834412",
          due_date: TODAY,
        },
      ];
    case "list_waitlist":
      return TABLE_DATA.waitlist_entries;
    case "list_pending_waitlist_notifications":
      return [];
    case "generate_weekly_recurring_lessons":
    case "generate_weekly_sessions":
    case "generate_access_passes":
      return null;
    default:
      return { __demoWriteBlocked: true };
  }
}

function createQueryBuilder(table) {
  let rows = [...(TABLE_DATA[table] || [])];
  let isMutation = false;
  let isSingle = false;
  let isMaybeSingle = false;
  let headCount = false;

  const builder = {
    select(_cols, opts) {
      if (opts?.count) headCount = true;
      return builder;
    },
    insert() {
      isMutation = true;
      return builder;
    },
    update() {
      isMutation = true;
      return builder;
    },
    upsert() {
      isMutation = true;
      return builder;
    },
    delete() {
      isMutation = true;
      return builder;
    },
    eq(col, val) {
      if (!isMutation) {
        rows = rows.filter((r) => r?.[col] === val);
      }
      return builder;
    },
    neq(col, val) {
      if (!isMutation) {
        rows = rows.filter((r) => r?.[col] !== val);
      }
      return builder;
    },
    in(col, vals) {
      if (!isMutation && Array.isArray(vals)) {
        const set = new Set(vals);
        rows = rows.filter((r) => set.has(r?.[col]));
      }
      return builder;
    },
    is(col, val) {
      if (!isMutation) {
        rows = rows.filter((r) => (r?.[col] ?? null) === val);
      }
      return builder;
    },
    ilike(col, pattern) {
      if (!isMutation) {
        const clean = String(pattern || "").replace(/%/g, "").toLowerCase();
        rows = rows.filter((r) => String(r?.[col] || "").toLowerCase().includes(clean));
      }
      return builder;
    },
    gte() {
      return builder;
    },
    lte() {
      return builder;
    },
    gt() {
      return builder;
    },
    lt() {
      return builder;
    },
    or() {
      return builder;
    },
    not() {
      return builder;
    },
    contains() {
      return builder;
    },
    range() {
      return builder;
    },
    filter() {
      return builder;
    },
    order() {
      return builder;
    },
    limit(n) {
      if (!isMutation) rows = rows.slice(0, n);
      return builder;
    },
    single() {
      isSingle = true;
      return builder;
    },
    maybeSingle() {
      isMaybeSingle = true;
      return builder;
    },
    /**
     * @param {((value: {data: any, error: {message: string}|null, count?: number}) => any)=} onFulfilled
     * @param {((reason: any) => any)=} onRejected
     * @returns {Promise<any>}
     */
    then(onFulfilled, onRejected) {
      /** @type {{data: any, error: {message: string}|null, count?: number}} */
      let payload;
      if (isMutation) {
        payload = {
          data: null,
          error: { message: "מצב הדגמה לצפייה בלבד — שינויים במערכת חסומים" },
        };
      } else if (headCount) {
        payload = {
          data: rows,
          count: rows.length,
          error: null,
        };
      } else {
        payload = {
          data: isSingle || isMaybeSingle ? (rows[0] ?? null) : rows,
          error: null,
        };
      }
      return Promise.resolve(payload).then(onFulfilled, onRejected);
    },
  };

  return builder;
}

/** @returns {any} */
export function createDemoSupabaseClient() {
  const demoSession = {
    access_token: "demo-readonly-token",
    user: DEMO_ADMIN_USER,
  };

  return {
    auth: {
      async getSession() {
        return { data: { session: demoSession }, error: null };
      },
      async getUser() {
        return { data: { user: DEMO_ADMIN_USER }, error: null };
      },
      onAuthStateChange() {
        return {
          data: {
            subscription: {
              unsubscribe() {},
            },
          },
        };
      },
      async signOut() {
        exitDemoAdminMode();
        return { error: null };
      },
      async signInWithPassword() {
        return { data: { session: demoSession, user: DEMO_ADMIN_USER }, error: null };
      },
      async signInWithOAuth() {
        return { data: {}, error: null };
      },
    },
    from(table) {
      return createQueryBuilder(table);
    },
    async rpc(fnName) {
      const result = handleDemoRpc(fnName);
      if (result && typeof result === "object" && !Array.isArray(result) && result.__demoWriteBlocked) {
        return {
          data: null,
          error: { message: "מצב הדגמה לצפייה בלבד — שינויים במערכת חסומים" },
        };
      }
      return { data: result, error: null };
    },
    functions: {
      async invoke() {
        return {
          data: null,
          error: { message: "מצב הדגמה לצפייה בלבד — פעולת סנכרון חסומה" },
        };
      },
    },
  };
}
