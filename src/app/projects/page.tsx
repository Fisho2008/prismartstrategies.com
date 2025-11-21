import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { galleries } from "@/content/galleries";

export const metadata: Metadata = {
  title: "Projects | PrismART Strategies",
  description:
    "Curated galleries and narratives from PrismART Strategies' transatlantic collaborations.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen text-white relative overflow-hidden">
      <div className="absolute inset-0 prism-bg-variant opacity-70"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#03040b]/35 via-[#05060d]/60 to-[#05060d]/85"></div>

      <div className="relative pt-28 pb-12 px-4 text-center border-b border-white/10">
        <p className="text-xs uppercase tracking-[0.5em] text-rose-gold">
          Archive
        </p>
        <h1 className="text-5xl md:text-6xl font-display font-bold mt-4">
          Curated Projects & Galleries
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto mt-4">
          Stories of exhibitions, residencies, and strategic interventions across Europe, Japan, and the United States.
        </p>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 py-16 space-y-12">
        <div className="grid gap-10 md:grid-cols-2">
          {galleries.map((gallery) => (
            <article
              key={gallery.slug}
              className="glass-panel border border-white/10 rounded-[32px] overflow-hidden flex flex-col shadow-lg shadow-black/20"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={gallery.heroImage}
                  alt={gallery.title}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-black/50 px-3 py-1 text-xs uppercase tracking-[0.4em] rounded-full">
                  {gallery.category}
                </div>
              </div>
              <div className="p-6 flex flex-col gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-gray-500">
                    {gallery.location} • {gallery.year}
                  </p>
                  <h2 className="text-2xl font-display font-semibold mt-2">
                    {gallery.title}
                  </h2>
                </div>
                <p className="text-gray-300">{gallery.summary}</p>
                <div className="text-sm text-gray-400 leading-relaxed">
                  {gallery.story}
                </div>
                <div className="pt-2">
                  <Link
                    href={`/projects/${gallery.slug}`}
                    className="inline-flex items-center text-rose-gold hover:text-white transition-colors uppercase tracking-[0.4em] text-xs"
                  >
                    View Story <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

