import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { galleries } from "@/content/galleries";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return galleries.map((gallery) => ({ slug: gallery.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const gallery = galleries.find((entry) => entry.slug === params.slug);
  if (!gallery) {
    return {
      title: "Project Not Found",
    };
  }
  return {
    title: `${gallery.title} | PrismART Strategies`,
    description: gallery.summary,
  };
}

export default function ProjectDetailPage({ params }: Props) {
  const gallery = galleries.find((entry) => entry.slug === params.slug);
  if (!gallery) {
    notFound();
  }

  return (
    <div className="min-h-screen text-white relative overflow-hidden">
      <div className="absolute inset-0 prism-bg-variant opacity-70"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#03040b]/35 via-[#05060d]/60 to-[#05060d]/85"></div>

      <div className="relative">
        <div className="relative h-[60vh] w-full overflow-hidden">
          <Image
            src={gallery.heroImage}
            alt={gallery.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-[#05060d]"></div>
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center px-4">
            <p className="text-xs uppercase tracking-[0.5em] text-rose-gold">
              {gallery.category}
            </p>
            <h1 className="text-4xl md:text-6xl font-display font-bold mt-4">
              {gallery.title}
            </h1>
            <p className="text-gray-300 mt-3">
              {gallery.location} • {gallery.year}
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-16 space-y-10 relative">
          <section className="space-y-4">
            <h2 className="text-xl uppercase tracking-[0.4em] text-gray-500">
              Overview
            </h2>
            <p className="text-lg text-gray-200">{gallery.summary}</p>
            <p className="text-gray-300 leading-relaxed">{gallery.story}</p>
          </section>

          {gallery.highlights && gallery.highlights.length > 0 && (
            <section className="bg-[#05060d]/75 border border-white/10 rounded-3xl p-6 backdrop-blur-md space-y-4">
              <h3 className="text-2xl font-display text-white">Highlights</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                {gallery.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {gallery.partners && gallery.partners.length > 0 && (
            <section className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md space-y-3">
              <h3 className="text-2xl font-display text-rose-gold">Partners</h3>
              <div className="flex flex-wrap gap-3 text-sm uppercase tracking-[0.3em] text-gray-400">
                {gallery.partners.map((partner) => (
                  <span
                    key={partner}
                    className="px-4 py-2 border border-white/20 rounded-full"
                  >
                    {partner}
                  </span>
                ))}
              </div>
            </section>
          )}

          <section className="text-center space-y-4">
            <p className="text-gray-300">
              Ready to craft a similar initiative or commission a bespoke program?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-10 py-4 bg-rose-gold text-midnight font-semibold uppercase tracking-[0.4em] hover:bg-white transition-colors rounded-lg"
            >
              Start a Brief
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}

