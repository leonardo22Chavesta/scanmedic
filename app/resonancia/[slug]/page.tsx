import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/landing/landing-page";
import { findLanding, landingCopy, landings } from "@/lib/landings";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return landings.map((landing) => ({ slug: landing.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const landing = findLanding((await params).slug);
  if (!landing) return {};
  return {
    title: landing.metaTitle,
    description: landingCopy.heroText,
  };
}

export default async function ResonanciaLandingPage({ params }: Props) {
  const landing = findLanding((await params).slug);
  if (!landing) notFound();
  return <LandingPage landing={landing} />;
}
