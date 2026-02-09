import { Button } from "@heroui/react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-rvs-dark text-white pt-32 pb-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            Our Mission
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 container mx-auto px-4 max-w-3xl">
        <div className="prose prose-lg text-gray-600">
          <p className="mb-6">
            At ROAM360, our mission is to empower fleet managers with a cutting-edge, all-in-one solution for seamless vehicle tracking, monitoring, and optimisation. We are committed to transforming fleet management by unifying diverse technologies—DVRs, standalone trackers, AI-driven road defect detection, and route optimisation—into a single, intuitive platform.
          </p>
          <p className="mb-6">
            Our advanced fleet management software provides real-time insights, enhances operational efficiency, and ensures compliance, all while streamlining job tracking and navigation through an integrated in-vehicle management system (IVMS). By delivering a powerful, user-friendly experience, ROAM360 helps businesses optimize performance, reduce costs, and drive smarter, safer fleet operations.
          </p>
          <p>
            With ROAM360, fleet management is no longer a challenge—it’s a seamless, intelligent experience.
          </p>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Take control of your fleet today.</h2>
          <Button size="lg" className="bg-rvs-green text-white font-medium shadow-lg shadow-green-500/20">
            Contact Us
          </Button>
        </div>
      </section>
    </main>
  );
}