import { TemplateType } from "@/types/wedding";
import { notFound } from "next/navigation";
import SimpleTemplate from "@/components/templates/SimpleTemplate";
import PremiumTemplate from "@/components/templates/PremiumTemplate";
import CreativeTemplate from "@/components/templates/CreativeTemplate";

interface Props {
  params: Promise<{ name: string }>;
}

export default async function TemplatePreviewPage({ params }: Props) {
  const { name } = await params;

  const templateType = name as TemplateType;

  if (
    !["simple", "creative", "advanced", "premium", "more-colors"].includes(
      templateType,
    )
  ) {
    notFound();
  }

  // Demo data for preview
  const demoData = {
    groomName: "Jamshid",
    brideName: "Shahlo",
    date: "04.04.2026",
    location: 'Toshkent, "Navro\'z" restorani',
    template: templateType,
    pictures: ["/hero.png", "/simple-preview.png", "/premium-preview.png", "/creative-preview.png"],
    description:
      "Biz bu quvonchli kunimizda sizni ko'rishdan juda baxtiyormiz. Bizning sevgi tariximizga guvoh bo'ling.",
  };

  const Template =
    {
      simple: SimpleTemplate,
      creative: CreativeTemplate,
      premium: PremiumTemplate,
      advanced: PremiumTemplate,
      "more-colors": CreativeTemplate,
    }[templateType] || SimpleTemplate;

  return (
    <main>
      {/* Banner for preview mode */}
      <div className="fixed top-0 left-0 right-0 z-100 bg-gold text-white text-[10px] font-black uppercase tracking-[0.5em] py-2 text-center shadow-lg">
        Shablonni Ko'rish Rejimi
      </div>
      <Template data={demoData} />
    </main>
  );
}
