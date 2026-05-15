import React from "react";
import { notFound } from "next/navigation";
import NewExamQuiz from "@/app/components/NewExamQuiz";
import { getNewExam, getNewExamList, NEW_EXAM_TYPES } from "@/app/lib/newQuestions";

type Params = { slug: string; examNum: string };

export default async function NewExamQuizPage({ params }: { params: Promise<Params> }) {
  const { slug, examNum } = await params;
  const typeEntry = NEW_EXAM_TYPES.find((t) => t.slug === slug);
  if (!typeEntry) notFound();

  const num = parseInt(examNum, 10);
  const exam = getNewExam(slug, num);
  if (!exam) notFound();

  return <NewExamQuiz exam={exam} typeName={typeEntry.name} typeSlug={slug} />;
}

export function generateStaticParams() {
  const seen = new Set<string>();
  const params: { slug: string; examNum: string }[] = [];

  for (const t of NEW_EXAM_TYPES) {
    if (seen.has(t.slug)) continue;
    seen.add(t.slug);
    const exams = getNewExamList(t.slug);
    for (const e of exams) {
      params.push({ slug: t.slug, examNum: String(e.num) });
    }
  }

  return params;
}
