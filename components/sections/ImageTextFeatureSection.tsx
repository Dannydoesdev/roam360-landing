'use client';

import { Button, Card, Chip } from "@heroui/react";
import { cn } from "@heroui/react";
import { FeatureSection } from "@/lib/types";
import Link from "next/link";

export function ImageTextFeatureSection({
  title,
  description,
  imageSrc,
  orientation = "left",
  badge,
  ctaText,
  ctaLink
}: FeatureSection) {

  // Orientation determines image/text layout for 'zig-zig' effect down page
  const isLeft = orientation === "left";

  return (
    <section className="py-24 relative overflow-hidden bg-white">
      <div className="container px-4 mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-0">
          <div className={cn(
            "relative w-full h-100 lg:h-150 rounded-3xl overflow-hidden shadow-2xl order-1",
            "lg:row-start-1",
            isLeft ? "lg:col-start-1 lg:col-end-9" : "lg:col-start-5 lg:col-end-13"
          )}>
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
              style={{
                backgroundImage: `url('${imageSrc || "/images/placeholder.jpg"}')`,
                backgroundColor: '#cdd0d721'
              }}
            />
            <div className="absolute inset-0 bg-black/5" />
          </div>

          <div className={cn(
            "relative z-10 order-2 pointer-events-none", // pointer-events-none lets clicks pass through the padding area
            "lg:row-start-1",
            // Left Mode: Starts at 7, ends at 13 (6 cols wide) -> Overlaps image by 2 cols
            // Right Mode: Starts at 1, ends at 7 (6 cols wide) -> Overlaps image by 2 cols
            isLeft ? "lg:col-start-7 lg:col-end-13" : "lg:col-start-1 lg:col-end-7"
          )}>
            {/* The Actual Card */}
            <Card className="w-full backdrop-blur-md bg-[#f8f8f84d]  shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-white/50 pointer-events-auto">
              <Card.Content className="p-8 md:p-12 gap-6">

                {badge && (
                  <Chip
                    className="bg-rvs-green/10 text-rvs-green font-bold border-none rounded-sm"
                    size="sm"
                  >
                    {badge}
                  </Chip>
                )}

                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
                    {title}
                  </h2>
                  <p className="text-lg text-gray-800 leading-relaxed">
                    {description}
                  </p>
                </div>

                {(ctaText && ctaLink) && (
                  <Link href={ctaLink}>
                    <div className="pt-2">
                      <Button
                        className="bg-rvs-green text-white font-bold px-8 shadow-lg shadow-green-500/20 rounded-full"
                        size="lg"
                      >
                        {ctaText}
                      </Button>
                    </div>
                  </Link>
                )}
              </Card.Content>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
