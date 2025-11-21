import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About | PrismART Strategies",
  description: "Learn about Founder Aida Balamaci and the mission of PrismART Strategies.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen text-white relative overflow-hidden">
      <div className="absolute inset-0 prism-bg-variant opacity-70"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#03040b]/4 via-[#05060d]/55 to-[#05060d]/75" />
      {/* Header */}
      <div className="relative z-10 pt-24 pb-12 px-4 text-center border-b border-white/10 backdrop-blur-sm bg-[#05060d]/70">
        <h1 className="text-5xl md:text-6xl font-display font-bold mb-4">About The Founder</h1>
        <p className="text-rose-gold uppercase tracking-widest text-sm">Leadership & Vision</p>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-16 space-y-16">
        
        {/* Intro / Short Bio */}
        <section className="space-y-6 bg-[#05060d]/75 border border-white/10 rounded-3xl p-8 backdrop-blur-md shadow-lg shadow-black/20">
          <h2 className="text-3xl font-display font-semibold text-opaline-green">Aida Balamaci</h2>
          <p className="text-xl leading-relaxed text-gray-200 font-display">
            Aida Balamaci is an arts manager, curator, and cultural diplomat specializing in cross-cultural collaboration and strategic development for the creative and cultural industries.
          </p>
          <p className="text-gray-400 leading-relaxed">
            Founder of PrismART Strategies, she brings over a decade of experience working with institutions such as the United Nations, the Austrian Consulate General, and the Austrian Cultural Forum in New York. She is currently completing an MBA in Creative & Cultural Industries.
          </p>
        </section>

        {/* Detailed Bio / Long Version */}
        <section className="space-y-6 bg-[#05060d]/75 border border-white/10 rounded-3xl p-8 backdrop-blur-md shadow-lg shadow-black/20">
          <h3 className="text-2xl font-display font-semibold text-white">A Decade of Leadership</h3>
          <div className="prose prose-invert prose-lg max-w-none text-gray-300 space-y-6">
            <p>
              With expertise spanning the creative and cultural industries, PrismART Strategies draws upon over a decade of leadership experience across the diplomatic, cultural, and private sectors.
            </p>
            <p>
              Aida’s previous roles include service at the United Nations in Belgium and New York, where she specialized in global partnerships, advocacy, and community engagement; Cultural & Community Attaché for the Austrian Consulate General in New York; and Head of Visual Arts, Architecture & Design at the Austrian Cultural Forum New York.
            </p>
            <p>
              Across these positions, Aida’s work has consistently leveraged the arts as a transformative force for dialogue, diplomacy, and economic and cultural exchange.
            </p>
            <p>
              Aida’s work is rooted in the belief that art is a transformative force for diplomacy, trade, and dialogue. She is currently completing her MBA in Creative & Cultural Industries, bringing additional strategic and business insight to her consulting and curatorial practice.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-md">
          <h3 className="text-2xl font-display font-semibold text-rose-gold mb-6">Our Mission</h3>
          <div className="space-y-4 text-lg leading-relaxed">
            <p>
              At PrismART, we view art as a prism — refracting light into perspectives, ideas, and shared experiences that drive human connection.
            </p>
            <p className="font-semibold text-white">
              Our mission is to illuminate pathways between cultures and to empower creative ecosystems to thrive with integrity, purpose, and global reach.
            </p>
          </div>
        </section>

        {/* Brand Alignment */}
        <section className="bg-[#05060d]/75 border border-white/10 rounded-3xl p-6 backdrop-blur-md space-y-4">
          <h3 className="text-2xl font-display text-white">Brand Coordination</h3>
          <p className="text-gray-300">
            The website mirrors our print identity—midnight base, opaline accents, rose-gold typography—so every
            touchpoint feels cohesive. This consistency reinforces trust when we communicate with institutions across
            Europe, Japan, and the U.S.
          </p>
        </section>

        {/* Founder Contact */}
        <section className="bg-[#05060d]/80 border border-white/10 rounded-3xl p-6 backdrop-blur-md space-y-2 text-center md:text-left">
          <p className="text-xs uppercase tracking-[0.5em] text-gray-500">Founder & CEO</p>
          <h3 className="text-2xl font-display text-white">Aida Balamaci</h3>
          <p className="text-gray-300">aidabalamaci@prismart.com</p>
          <p className="text-gray-300">+43 664 386 2681</p>
          <p className="text-gray-400">New York • Vienna</p>
        </section>

      </div>
    </div>
  );
}

