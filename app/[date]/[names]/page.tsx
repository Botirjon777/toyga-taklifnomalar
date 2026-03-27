import { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import { getWeddingData } from '@/lib/wedding-data';
import SimpleTemplate from '@/components/templates/SimpleTemplate';
import PremiumTemplate from '@/components/templates/PremiumTemplate';
import CreativeTemplate from '@/components/templates/CreativeTemplate';

interface Props {
  params: Promise<{ date: string; names: string }>;
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { date, names } = await params;
  const wedding = await getWeddingData(date, names);

  if (!wedding) return { title: 'Wedding Invitation' };

  return {
    title: `${wedding.groomName} va ${wedding.brideName}ning To'y Taklifnomasi`,
    description: `${wedding.groomName} va ${wedding.brideName}ning ${wedding.date} kuni ${wedding.location}da bo'lib o'tadigan to'ylariga taklifnoma.`,
    openGraph: {
      title: `${wedding.groomName} va ${wedding.brideName}ning To'yi`,
      images: [wedding.pictures?.[0] || '/hero.png'],
    },
  };
}

export default async function WeddingPage({ params }: Props) {
  const { date, names } = await params;
  const wedding = await getWeddingData(date, names);

  if (!wedding) {
    notFound();
  }

  const Template = {
    simple: SimpleTemplate,
    creative: CreativeTemplate,
    premium: PremiumTemplate,
    advanced: PremiumTemplate, // Fallback for now
    'more-colors': CreativeTemplate, // Fallback for now
  }[wedding.template] || SimpleTemplate;

  return (
    <main>
      <Template data={wedding} />
    </main>
  );
}
