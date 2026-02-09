'use client';

import { Card, Button } from '@heroui/react';
import Image from 'next/image';
import Link from 'next/link';

const industries = [
  { title: "Waste & Cleansing", img: "/images/home-waste-cover.avif", href: "/features/waste-cleansing" },
  { title: "Materials Handling", img: "/images/home-materials-handling-cover.avif", href: "/features/materials-handling" },
  { title: "Light Vehicle Fleets", img: "/images/home-light-vehicle-cover.avif", href: "/features/light-vehicle-fleets" },
];

export function IndustryGrid() {
  return (
    <section className="py-20 bg-white">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-rvs-dark">
            Tailored Fleet Tracking for Maximum Efficiency
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {industries.map((item, idx) => (
            <Link key={idx} href={item.href}>
              <Card className="h-64 group relative border-none overflow-hidden">
                <div className="absolute inset-0 bg-gray-800">
                  <Image src={item.img} alt={item.title} fill
                    sizes="(max-width: 768px) 90vw, 33vw"
                    className="object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                </div>

                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 z-10">
                  <h3 className="text-2xl font-bold text-white mb-4 text-center">{item.title}</h3>
                  <Button
                    className="bg-transparent border-white text-white group-hover:bg-rvs-green group-hover:border-rvs-green transition-colors rounded-full"
                    variant="outline"
                  >
                    Learn More
                  </Button>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}