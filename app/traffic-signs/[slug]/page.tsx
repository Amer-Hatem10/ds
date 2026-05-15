import { notFound } from "next/navigation";
import signalsData from "@/signals.json";
import TrafficSignsGrid from "@/app/components/TrafficSignsGrid";

const SLUG_MAP: Record<string, { categoryKey: string; label: string; color: string; lightColor: string }> = {
  warning: {
    categoryKey: "اشارات التحذير",
    label: "إشارات التحذير",
    color: "#d97706",
    lightColor: "#fffbeb",
  },
  guidance: {
    categoryKey: "( شاخصات إرشاد)",
    label: "شاخصات الإرشاد",
    color: "#2563eb",
    lightColor: "#eff6ff",
  },
  "road-markings": {
    categoryKey: "(رسومات على الطريق)",
    label: "رسومات على الطريق",
    color: "#059669",
    lightColor: "#ecfdf5",
  },
  "traffic-lights": {
    categoryKey: "(الآلات الضوئية)",
    label: "الآلات الضوئية",
    color: "#7c3aed",
    lightColor: "#f5f3ff",
  },
  auxiliary: {
    categoryKey: "(الإشارات المساعدة)",
    label: "الإشارات المساعدة",
    color: "#c0392b",
    lightColor: "#fdf2f2",
  },
};

const ALL_CATEGORIES = Object.entries(SLUG_MAP).map(([slug, v]) => ({
  slug,
  label: v.label,
  color: v.color,
  lightColor: v.lightColor,
}));

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(SLUG_MAP).map((slug) => ({ slug }));
}

export default async function TrafficSignsCategoryPage({ params }: Props) {
  const { slug } = await params;
  const config = SLUG_MAP[slug];
  if (!config) notFound();

  const signals = signalsData.filter((s) => s.category === config.categoryKey);

  return (
    <TrafficSignsGrid
      categorySlug={slug}
      categoryLabel={config.label}
      categoryColor={config.color}
      signals={signals}
      allCategories={ALL_CATEGORIES}
    />
  );
}
