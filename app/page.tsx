import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { IndustryGrid } from "@/components/sections/IndustryGrid";
import { siteContent } from "@/lib/data";
import { Button } from "@heroui/react";
import Link from "next/link";

export default function Home() {
  const { home } = siteContent;

  return (
    <main className="min-h-screen bg-white">
      <section className="text-rvs-dark py-32 relative overflow-hidden">

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
              {home.title}
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl">
              {home.subtitle}
            </p>
            <div className="flex gap-4">
              <Link href="/contact">
                <Button className="bg-rvs-green text-white px-10 py-6 text-lg font-bold">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges Section (Dark Green) */}
      {home.homeChallenges && (
        <FeatureGrid
          title="Challenges of Fleet Management Systems"
          items={home.homeChallenges}
          variant="challenges"
        />
      )}

      {/* Features with CTAs */}
      {home.clickableFeatures && (
        <FeatureGrid
          title="Smarter Fleet Management, Simplified"
          subtitle="Take full command of your fleet operations with advanced tracking."
          items={home.clickableFeatures}
          variant="clickable"
        />
      )}

      {/* Detailed Features (Light Green) */}
      {home.detailedFeatures && (
        <FeatureGrid
          title="ROAM360 - The Ultimate Fleet Management Solution"
          subtitle="Seamless Tracking, Monitoring, and Optimisation for Your Fleet"
          items={home.detailedFeatures}
          variant="detailed"
        />
      )}

      {/* Industry Solutions (Clickable images) */}
      <IndustryGrid />

      {/* Footer CTA */}
      <section className="py-20 border-t container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Take control of your fleet today.</h2>
        <Link href="/contact">
          <Button className="bg-rvs-green text-white font-bold rounded-full" size="lg">Contact Us</Button>
        </Link>
      </section>
    </main>
  );
}