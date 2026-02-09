import { notFound } from 'next/navigation';
import { siteContent } from '@/lib/data';
import { ImageTextFeatureSection } from '@/components/sections/ImageTextFeatureSection';
import { FeatureGrid } from '@/components/sections/FeatureGrid';
import { Button } from '@heroui/react';
import Image from 'next/image';
import Link from 'next/link';

export async function generateStaticParams() {
  const slugs = Object.keys(siteContent).filter((key) => key !== 'home');
  return slugs.map((slug) => ({ slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params;
  const data = siteContent[slug as keyof typeof siteContent];

  if (!data) return notFound();

  return (
    <main className='min-h-screen bg-white'>
      {/* Hero Section (Common) */}

      <section className='text-white pt-32 pb-24 relative'>
        {data.heroImage ? (
          <Image
            src={data.heroImage}
            alt={data.title}
            fill
            className='object-cover opacity-85'
          />
        ) : (
          <div className='absolute inset-0 bg-linear-to-r from-rvs-dark to-rvs-blue opacity-90' />
        )}
        <div className='container mx-auto px-4 relative z-10'>
          <h1 className='text-5xl md:text-6xl font-bold mb-4 tracking-tight'>
            {data.title}
          </h1>
          {data.subtitle && (
            <p className='text-xl text-gray-400'>{data.subtitle}</p>
          )}
        </div>
      </section>

      {/* Intro Section */}
      {data.introTitle && (
        <section className='py-20 text-center container mx-auto px-4 max-w-4xl'>
          <h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-6'>
            {data.introTitle}
          </h2>
          <p className='text-xl text-gray-600 leading-relaxed mb-10'>
            {data.introDescription}
          </p>
          {(data.introCta && data.introLink) && (
            <Link href={data.introLink}>
            <Button
              className='bg-rvs-green text-white font-bold px-8 rounded-full'
              size='lg'
            >
              {data.introCta}
              </Button>
              </Link>
          )}
        </section>
      )}

      {/* Industry Challenges (Industry pages only) */}
      {data.industryChallenges && (
        <div className='bg-white -mt-10 mb-10'>
          <FeatureGrid items={data.industryChallenges} variant='industry' />
        </div>
      )}

      {/* Feature Sections - text / image overlays (Common) */}
      {data.features && (
        <div className='flex flex-col'>
          {data.features.map((section, idx) => (
            <ImageTextFeatureSection key={idx} {...section} />
          ))}
        </div>
      )}

      {/* Footer CTA */}
      <section className='py-24 bg-gray-50 border-t border-gray-200'>
        <div className='container mx-auto px-4 text-center'>
          <h2 className='text-3xl font-bold mb-6'>
            Take control of your {data.title}
          </h2>
          <Link href="/contact">
          <Button size='lg' className='bg-rvs-dark text-white font-medium'>
            Contact Us
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
