import signalsData from "@/signals.json";
import TrafficSignsGrid from "@/app/components/TrafficSignsGrid";

const ALL_CATEGORIES = [
  { slug: "warning", label: "إشارات التحذير", color: "#d97706", lightColor: "#fffbeb" },
  { slug: "guidance", label: "شاخصات الإرشاد", color: "#2563eb", lightColor: "#eff6ff" },
  { slug: "road-markings", label: "رسومات على الطريق", color: "#059669", lightColor: "#ecfdf5" },
  { slug: "traffic-lights", label: "الآلات الضوئية", color: "#7c3aed", lightColor: "#f5f3ff" },
  { slug: "auxiliary", label: "الإشارات المساعدة", color: "#c0392b", lightColor: "#fdf2f2" },
];

export default function TrafficSignsWarning() {
  const signals = signalsData.filter((s) => s.category === "اشارات التحذير");
  return (
    <TrafficSignsGrid
      categorySlug="warning"
      categoryLabel="إشارات التحذير"
      categoryColor="#d97706"
      signals={signals}
      allCategories={ALL_CATEGORIES}
    />
  );
}
