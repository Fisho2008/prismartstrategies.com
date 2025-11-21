"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Globe,
  Lightbulb,
  Users,
  Sparkle,
  Quote,
} from "lucide-react";
import {
  heroContent,
  projectHighlights,
  servicePillars,
  testimonials,
  engagementTracks,
  pressMentions,
} from "@/content/site";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const serviceIcons = {
  strategy: Lightbulb,
  curation: Globe,
  brokerage: Users,
} as const;

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center px-4 py-24 prism-light spectrum-bg hero-wallpaper overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/window.svg')] bg-no-repeat bg-center bg-cover mix-blend-overlay"></div>

        <div className="relative z-10 max-w-6xl mx-auto grid lg:grid-cols-[3fr,2fr] gap-16 items-center">
          <motion.div
            className="space-y-8 text-center lg:text-left"
            initial="initial"
            animate="animate"
            variants={stagger}
          >
            <motion.p
              variants={fadeInUp}
              className="inline-flex items-center gap-2 text-xs tracking-[0.4em] uppercase text-rose-gold"
            >
              <Sparkle className="w-3 h-3" /> {heroContent.eyebrow}
            </motion.p>
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-6xl font-display font-bold leading-tight"
            >
              {heroContent.title.split("direction.")[0]}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-opaline-green to-soft-violet">
                direction.
              </span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="uppercase tracking-[0.5em] text-[11px] text-white/70"
            >
              Light refracted becomes direction
            </motion.p>
            <motion.p
              variants={fadeInUp}
              className="text-gray-300 text-lg leading-relaxed"
            >
              {heroContent.description}
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center gap-4 pt-4"
            >
              <Link
                href="/services"
                className="px-8 py-4 bg-white text-midnight font-medium rounded-none hover:bg-rose-gold transition-colors duration-300 min-w-[200px]"
              >
                Explore Our Services
              </Link>
              <Link
                href="/about"
                className="px-8 py-4 border border-white/20 text-white font-medium rounded-none hover:bg-white/10 transition-colors duration-300 min-w-[200px]"
              >
                About the Founder
              </Link>
            </motion.div>
          </motion.div>

          <div className="glass-panel p-8 rounded-3xl space-y-6">
            <p className="text-sm uppercase tracking-[0.4em] text-gray-400">
              Spectrum of capability
            </p>
            <ul className="space-y-4 text-gray-200 text-sm">
              {heroContent.capabilities.map((capability) => (
                <li key={capability}>• {capability}</li>
              ))}
            </ul>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
              {heroContent.stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl font-display text-white">
                    {stat.value}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.3em] text-gray-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 px-4 bg-midnight">
        <div className="max-w-3xl mx-auto text-center">
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 font-display leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-white font-semibold">PrismART Strategies</span> is a transatlantic consulting and curatorial practice operating at the intersection of art, business, and cultural diplomacy. We help artists, galleries, institutions, and foundations navigate global markets, cultivate meaningful collaborations, and bring visionary projects to life.
          </motion.p>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 px-4 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Our Expertise</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-soft-violet to-opaline-green mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {servicePillars.map((pillar) => {
              const Icon = serviceIcons[pillar.icon];
              const paletteClasses = {
                strategy: "bg-soft-violet/20 text-soft-violet",
                curation: "bg-opaline-green/20 text-opaline-green",
                brokerage: "bg-rose-gold/20 text-rose-gold",
              }[pillar.icon];

              return (
                <div
                  key={pillar.title}
                  className="glass-panel p-8 rounded-xl hover:bg-white/10 transition-colors duration-300 group"
                >
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${paletteClasses}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 font-display">
                    {pillar.title}
                  </h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {pillar.description}
                  </p>
                  <Link
                    href="/services"
                    className="inline-flex items-center text-rose-gold hover:text-white transition-colors text-sm font-medium uppercase tracking-wider"
                  >
                    Learn More <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engagement pathways */}
      <section className="py-24 px-4 bg-midnight">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.4em] text-gray-500">
              Engagement pathways
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mt-3">
              Choose how we collaborate
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {engagementTracks.map((track) => (
              <div
                key={track.title}
                className="glass-panel rounded-3xl p-8 border border-white/10 flex flex-col space-y-4"
              >
                <p className="text-xs uppercase tracking-[0.4em] text-gray-500">
                  {track.audience}
                </p>
                <h3 className="text-2xl font-display text-white">{track.title}</h3>
                <p className="text-gray-400 flex-1">{track.summary}</p>
                <Link
                  href={track.href}
                  className="inline-flex items-center text-rose-gold hover:text-white transition-colors uppercase tracking-[0.3em] text-xs"
                >
                  {track.ctaLabel} <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects & Collaborations */}
      <section className="py-24 px-4 bg-midnight">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.4em] text-gray-500">
              Projects & Collaborations
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mt-3">
              Selected engagements across continents
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {projectHighlights.map((project) => (
              <div
                key={project.title}
                className="glass-panel p-6 rounded-2xl h-full flex flex-col space-y-4"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-rose-gold">
                  {project.location}
                </p>
                <h3 className="text-xl font-display font-semibold text-white">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm flex-1">{project.summary}</p>
                <span className="text-gray-500 text-xs tracking-[0.4em] uppercase">
                  {project.year}
                </span>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white uppercase tracking-[0.4em] text-xs hover:bg-white/10 transition-colors"
            >
              View All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Press / Recognition */}
      <section className="py-12 px-4 bg-[#05060d] border-t border-b border-white/5">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <p className="text-xs uppercase tracking-[0.4em] text-gray-500">
            Recognized by
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {pressMentions.map((press) => (
              <div key={press.outlet} className="space-y-3">
                <p className="text-sm uppercase tracking-[0.4em] text-rose-gold">
                  {press.outlet}
                </p>
                <p className="text-gray-300 text-sm italic">{press.quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial / CTA */}
      <section className="py-24 px-4 bg-white/5">
        <div className="max-w-4xl mx-auto glass-panel rounded-3xl p-10 text-center space-y-6">
          <Quote className="w-10 h-10 mx-auto text-rose-gold" />
          <p className="text-2xl font-display text-white">
            {testimonials[0]?.quote}
          </p>
          <p className="text-sm uppercase tracking-[0.4em] text-gray-400">
            {testimonials[0]?.author}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-rose-gold text-midnight font-bold text-lg rounded-none hover:bg-white transition-colors duration-300"
          >
            Contact PrismART Strategies
          </Link>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-4 text-center">
        <div className="max-w-2xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            Let’s shape powerful cultural narratives together.
          </h2>
          <Link 
            href="/contact" 
            className="inline-block px-8 py-4 bg-rose-gold text-midnight font-bold text-lg rounded-none hover:bg-white transition-colors duration-300"
          >
            Contact PrismART Strategies
          </Link>
        </div>
      </section>
    </div>
  );
}
