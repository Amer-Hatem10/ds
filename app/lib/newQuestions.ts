import rawData from "@/questions-new.json";

export interface NewQuestion {
  index: number;
  type: "text" | "image";
  text: string;
  signals: string[];
  image: string | null;
  audio: string | null;
  options: string[];
  opt_images: (string | null)[];
  opt_audio: (string | null)[];
  correct: number;
}

export interface NewExam {
  id: number;
  num: number;
  title: string;
  question_count: number;
  questions: NewQuestion[];
}

export interface NewExamType {
  name: string;
  slug: string;
  exam_type: string;
  exams: Omit<NewExam, "questions">[];
}

const QUESTIONS_PER_EXAM = 30;

// All 19 exam types with their slugs and display names
export const NEW_EXAM_TYPES: { exam_type: string; slug: string; name: string }[] = [
  { exam_type: "اسئلة تؤوريا خصوصي", slug: "private", name: "خصوصي" },
  { exam_type: "اسئلة تؤوريا خصوصي (استكمالي)", slug: "private-completion", name: "خصوصي (استكمالي)" },
  { exam_type: "اسئلة تؤوريا خصوصي (شفوي)", slug: "private-oral", name: "خصوصي (شفوي)" },
  { exam_type: "اسئلة تؤوريا شامل شحن ثقيل", slug: "truck", name: "شامل شحن ثقيل" },
  { exam_type: "اسئلة تؤوريا شامل شحن ثقيل (استكمالي)", slug: "heavy-truck-completion", name: "شحن ثقيل (استكمالي)" },
  { exam_type: "اسئلة تؤوريا شامل عمومي", slug: "public", name: "شامل عمومي" },
  { exam_type: "اسئلة تؤوريا شامل عمومي (استكمالي)", slug: "public-completion", name: "عمومي (استكمالي)" },
  { exam_type: "اسئلة تؤوريا شحن خفيف", slug: "light-truck", name: "شحن خفيف" },
  { exam_type: "اسئلة تؤوريا شحن خفيف (استكمالي)", slug: "light-truck-completion", name: "شحن خفيف (استكمالي)" },
  { exam_type: "اسئلة تؤوريا شحن خفيف (شفوي)", slug: "light-truck-oral", name: "شحن خفيف (شفوي)" },
  { exam_type: "اسئلة تؤوريا دراجة نارية", slug: "motorcycle", name: "دراجة نارية" },
  { exam_type: "اسئلة تؤوريا دراجة نارية (استكمالي)", slug: "motorcycle-completion", name: "دراجة نارية (استكمالي)" },
  { exam_type: "اسئلة تؤوريا تراكتور", slug: "tractor", name: "تراكتور" },
  { exam_type: "اسئلة تؤوريا تراكتور (استكمالي)", slug: "tractor-completion", name: "تراكتور (استكمالي)" },
  { exam_type: "اسئلة تؤوريا باللغة الانجليزية", slug: "english", name: "باللغة الانجليزية" },
  { exam_type: "اسئلة شامل تدريب سياقة وإدارة مهنية", slug: "professional-driving", name: "تدريب سياقة وإدارة مهنية" },
  { exam_type: "اسئلة قبول عمومي", slug: "public-acceptance", name: "قبول عمومي" },
  { exam_type: "تحويل رخصة أجنبية خصوصي", slug: "foreign-license", name: "تحويل رخصة أجنبية خصوصي" },
  { exam_type: "تحويل رخصة أجنبية خصوصي (استكمالي)", slug: "foreign-license-completion", name: "تحويل رخصة أجنبية خصوصي (استكمالي)" },
];

type RawQuestion = {
  type: string;
  text: string;
  signals: string[];
  image: string | null;
  audio: string | null;
  options: string[];
  opt_images: (string | null)[];
  opt_audio: (string | null)[];
  correct: number;
  exam_type: string;
  rid: number;
};

const allQuestions: RawQuestion[] = rawData as RawQuestion[];

/** Returns true if the slug is an oral (شفوي) exam type */
function isOralSlug(slug: string): boolean {
  return slug.endsWith("-oral");
}

/**
 * Get exam models (list, no questions) for a given slug
 */
export function getNewExamList(slug: string): Omit<NewExam, "questions">[] {
  const typeEntry = NEW_EXAM_TYPES.find((t) => t.slug === slug);
  if (!typeEntry) return [];

  let questions = allQuestions.filter((q) => q.exam_type === typeEntry.exam_type);
  if (isOralSlug(slug)) {
    questions = questions.filter((q) => !!q.audio);
  }
  const total = questions.length;
  const count = Math.ceil(total / QUESTIONS_PER_EXAM);

  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    num: i + 1,
    title: `نموذج ${i + 1} - ${typeEntry.name}`,
    question_count: Math.min(QUESTIONS_PER_EXAM, total - i * QUESTIONS_PER_EXAM),
  }));
}

/**
 * Get a specific exam (with questions) for a given slug and model number
 */
export function getNewExam(slug: string, num: number): NewExam | null {
  const typeEntry = NEW_EXAM_TYPES.find((t) => t.slug === slug);
  if (!typeEntry) return null;

  let questions = allQuestions.filter((q) => q.exam_type === typeEntry.exam_type);
  if (isOralSlug(slug)) {
    questions = questions.filter((q) => !!q.audio);
  }
  const start = (num - 1) * QUESTIONS_PER_EXAM;
  const slice = questions.slice(start, start + QUESTIONS_PER_EXAM);
  if (slice.length === 0) return null;

  return {
    id: num,
    num,
    title: `نموذج ${num} - ${typeEntry.name}`,
    question_count: slice.length,
    questions: slice.map((q, idx) => ({
      index: idx + 1,
      type: q.type as "text" | "image",
      text: q.text,
      signals: q.signals || [],
      image: q.image ? q.image.replace(/\\/g, "/") : null,
      audio: q.audio || null,
      opt_images: (q.opt_images || []).map((img) => (img ? img.replace(/\\/g, "/") : null)),
      opt_audio: q.opt_audio || [],
      options: q.options || [],
      correct: q.correct,
    })),
  };
}

/**
 * Get all static params (slug + examNum) for all new types — for generateStaticParams
 */
export function getAllNewExamStaticParams(): { slug: string; examNum: string }[] {
  const seen = new Set<string>();
  const params: { slug: string; examNum: string }[] = [];

  for (const typeEntry of NEW_EXAM_TYPES) {
    const key = typeEntry.slug;
    if (seen.has(key)) continue;
    seen.add(key);

    const list = getNewExamList(typeEntry.slug);
    for (const exam of list) {
      params.push({ slug: typeEntry.slug, examNum: String(exam.num) });
    }
  }
  return params;
}

/**
 * Get display name for a slug
 */
export function getSlugName(slug: string): string {
  return NEW_EXAM_TYPES.find((t) => t.slug === slug)?.name ?? slug;
}

/**
 * Unique slugs (no duplicates from professional-driving alias)
 */
export const UNIQUE_NEW_SLUGS: string[] = [
  "private",
  "private-completion",
  "private-oral",
  "truck",
  "heavy-truck-completion",
  "public",
  "public-completion",
  "light-truck",
  "light-truck-completion",
  "light-truck-oral",
  "motorcycle",
  "motorcycle-completion",
  "tractor",
  "tractor-completion",
  "english",
  "professional-driving",
  "public-acceptance",
  "foreign-license",
  "foreign-license-completion",
];
