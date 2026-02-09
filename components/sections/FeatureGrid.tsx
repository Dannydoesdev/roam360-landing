'use client';

import { Card, Button } from '@heroui/react';
import { Icon } from '@/components/ui/Icon';
import { GridItem, ClickableGridItem } from '@/lib/types';
import { cn } from '@heroui/react';
import Link from 'next/link';

interface FeatureGridProps {
  title?: string;
  subtitle?: string;
  items: (GridItem | ClickableGridItem)[];
  variant?: 'challenges' | 'clickable' | 'detailed' | 'industry';
}

export function FeatureGrid({
  title,
  subtitle,
  items,
  variant = 'challenges',
}: FeatureGridProps) {

  const styles = {
    challenges: {
      section: "bg-rvs-pale",
      card: "bg-rvs-challenge-bg border-rvs-challenge-border border text-rvs-challenge-text",
      iconWrapper: "text-rvs-challenge-text",
      text: "text-rvs-challenge-text/80"
    },
    clickable: {
      section: "bg-white",
      // Hover state is handled via group-hover classes in the render loop below
      card: "text-center py-6 mb-4 bg-rvs-pale border-none hover:shadow-lg text-rvs-green h-full",
      iconWrapper: "text-rvs-green mb-4 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110",
      text: "text-gray-600"
    },
    detailed: {
      section: "bg-rvs-pale",
      card: "text-center bg-rvs-detail-bg border-rvs-detail-border border",
      iconWrapper: "text-rvs-green",
      text: "text-gray-700"
    },
    industry: {
      section: "bg-white",
      card: "bg-rvs-pale border-none hover:-translate-y-1",
      iconWrapper: "text-rvs-green mb-4",
      text: "text-gray-600"
    }
  };

  const currentStyle = styles[variant];

  // Helper to check if item is clickable for TS
  const isClickable = (item: any): item is ClickableGridItem => {
    return variant === 'clickable';
  };

  return (
    <section className={cn("py-20", currentStyle.section)}>
      <div className="container px-4 mx-auto">
        {title && (
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-rvs-dark">
              {title}
            </h2>
            {subtitle && <p className="text-gray-600 text-lg">{subtitle}</p>}
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-6">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="w-full md:w-[calc(33.333%-1rem)] min-w-75 flex"
            >
              <Card
                // 'group' enables the hover effects on children
                className={cn(
                  "w-full p-6 transition-all duration-300 shadow-sm relative overflow-hidden group",
                  currentStyle.card,
                  (variant === 'challenges') ? "items-start text-left" : "items-center text-center"
                )}
              >
                {item.icon && (
                  <Card.Header className="p-0 pb-4 flex-col items-center bg-transparent z-10">
                    <div className={cn("rounded-lg", currentStyle.iconWrapper)}>
                      <Icon name={item.icon} size={40} />
                    </div>
                  </Card.Header>
                )}

                <Card.Content className={cn(
                  "p-0 overflow-visible bg-transparent z-10 transition-transform duration-300",
                  variant === 'clickable' ? "group-hover:-translate-y-7" : ""
                )}>
                  <h3 className={cn("text-xl font-bold mb-2", variant === 'challenges' || variant === 'clickable' ? "text-inherit" : "text-gray-900")}>
                    {item.title}
                  </h3>
                  <p className={cn("leading-relaxed", currentStyle.text)}>
                    {item.description}
                  </p>
                </Card.Content>


                {isClickable(item) && (
                  <Card.Footer>
                    <div className="absolute bottom-6 left-0 right-0 flex justify-center opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 z-20">
                      <Link href={item.ctaLink || ''} className="w-auto">
                        <Button
                          className="bg-rvs-green text-white font-bold shadow-md rounded-full"
                          size="md"
                        >
                          {item.ctaText || "Explore"}
                        </Button>
                      </Link>
                    </div>
                  </Card.Footer>
                )}
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}