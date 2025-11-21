import { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Services | PrismART Strategies",
  description: "Strategic Advisory, Curatorial Practice, and Cultural Brokerage.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen text-white relative overflow-hidden">
      <div className="absolute inset-0 prism-bg-variant opacity-65"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#03040b]/35 via-[#05060d]/55 to-[#05060d]/75"></div>
       {/* Header */}
       <div className="relative pt-24 pb-12 px-4 text-center border-b border-white/5">
        <h1 className="text-5xl md:text-6xl font-display font-bold mb-4">Our Services</h1>
        <p className="text-soft-violet uppercase tracking-widest text-sm">Comprehensive Solutions for the Art World</p>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 py-16 space-y-24">
        
        {/* Pillar 1: Strategic Advisory */}
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4">
            <h2 className="text-3xl font-display font-bold text-white mb-4">Strategic Advisory</h2>
            <p className="text-gray-400 text-sm uppercase tracking-wider">Market Development & Branding</p>
          </div>
          <div className="md:col-span-8 bg-white/5 p-8 rounded-xl border border-white/10">
             <p className="text-lg text-gray-300 mb-8">
               We guide artists and cultural organizations through the complexities of the global art ecosystem.
             </p>
             <ul className="grid gap-4 sm:grid-cols-2">
               {[
                 "Transatlantic market development (US ↔ EU ↔ Japan)",
                 "Artist career strategy & portfolio positioning",
                 "Branding & visibility for artists and institutions",
                 "Partnerships, sponsorship development & fundraising",
                 "Integration of emerging technologies (Web3, AI)",
                 "Collection advisory for private clients"
               ].map((item, i) => (
                 <li key={i} className="flex items-start space-x-3">
                   <CheckCircle2 className="w-5 h-5 text-soft-violet shrink-0 mt-1" />
                   <span className="text-gray-300">{item}</span>
                 </li>
               ))}
             </ul>
          </div>
        </div>

        {/* Pillar 2: Curatorial Practice */}
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4">
            <h2 className="text-3xl font-display font-bold text-white mb-4">Curatorial Practice</h2>
            <p className="text-gray-400 text-sm uppercase tracking-wider">Exhibitions & Narratives</p>
          </div>
          <div className="md:col-span-8 bg-white/5 p-8 rounded-xl border border-white/10">
             <p className="text-lg text-gray-300 mb-8">
               We design exhibitions and cultural programs that amplify artistic voices.
             </p>
             <ul className="grid gap-4 sm:grid-cols-2">
               {[
                 "Exhibition concepts, narratives & thematic frameworks",
                 "Curatorial research & artist selection",
                 "Coordination of international exhibitions",
                 "Production oversight & project management",
                 "Artist representation & curatorial mentorship",
                 "Public programs, panels, and cultural dialogues"
               ].map((item, i) => (
                 <li key={i} className="flex items-start space-x-3">
                   <CheckCircle2 className="w-5 h-5 text-opaline-green shrink-0 mt-1" />
                   <span className="text-gray-300">{item}</span>
                 </li>
               ))}
             </ul>
          </div>
        </div>

        {/* Pillar 3: Cultural Brokerage */}
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4">
            <h2 className="text-3xl font-display font-bold text-white mb-4">Cultural Brokerage</h2>
            <p className="text-gray-400 text-sm uppercase tracking-wider">Collaboration & Diplomacy</p>
          </div>
          <div className="md:col-span-8 bg-white/5 p-8 rounded-xl border border-white/10">
             <p className="text-lg text-gray-300 mb-8">
               We build bridges across borders to foster dialogue and trust.
             </p>
             <ul className="grid gap-4 sm:grid-cols-2">
               {[
                 "Designing international collaborations",
                 "Strategic matchmaking (artists, curators, funders)",
                 "Advisory on cultural diplomacy & soft power",
                 "Facilitation of artistic exchange programs",
                 "Mediation in cross-cultural communication",
                 "Policy & international cultural strategy"
               ].map((item, i) => (
                 <li key={i} className="flex items-start space-x-3">
                   <CheckCircle2 className="w-5 h-5 text-rose-gold shrink-0 mt-1" />
                   <span className="text-gray-300">{item}</span>
                 </li>
               ))}
             </ul>
          </div>
        </div>

      </div>
    </div>
  );
}

