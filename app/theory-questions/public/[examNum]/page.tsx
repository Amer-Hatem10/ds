import React from "react";
import { notFound } from "next/navigation";
import ExamQuiz from "@/app/components/ExamQuiz";
import questionsData from "@/questions.json";

type Params = { examNum: string };

export default async function PublicExamPage({ params }: { params: Promise<Params> }) {
  const { examNum } = await params;
  const num = parseInt(examNum, 10);
  const data = (questionsData as Record<string, { name: string; exams: { id: number; num: number; title: string; question_count: number; questions: { index: number; text: string; image?: string; options: { id: string; text: string }[]; correct: number }[] }[] }>).taxi;
  const exam = data.exams.find((e) => e.num === num);
  if (!exam) notFound();

  return <ExamQuiz exam={exam} typeName={data.name} typeSlug="public" />;
}

export function generateStaticParams() {
  const data = (questionsData as Record<string, { exams: { num: number }[] }>).taxi;
  return data.exams.map((e) => ({ examNum: String(e.num) }));
}
