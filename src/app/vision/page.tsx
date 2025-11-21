import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vision | PrismART Strategies",
  description: "PrismART Manifesto: Where Light Becomes Dialogue.",
};

export default function VisionPage() {
  return (
    <div className="min-h-screen text-white flex flex-col items-center relative overflow-hidden">
      <div className="absolute inset-0 prism-bg-variant opacity-60"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#03040b]/25 via-[#05060d]/45 to-[#05060d]/65" />
      {/* Hero / Title */}
      <div className="relative pt-32 pb-16 px-4 text-center max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 leading-tight">
          PrismART Manifesto
        </h1>
        <p className="text-xl md:text-2xl text-opaline-green font-light italic">
          "Where Light Becomes Dialogue"
        </p>
      </div>

      {/* Manifesto Content */}
      <div className="max-w-3xl px-6 py-12 space-y-16 text-center relative">
        
        {/* Decorative prism line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-white/20 to-transparent pointer-events-none"></div>

        <div className="relative z-10 bg-midnight/80 backdrop-blur-sm py-8">
          <p className="text-xl md:text-2xl leading-relaxed font-display text-gray-200">
            At PrismART Strategies, we believe that art is more than an object — it is a force of orientation, reflection, and connection. 
          </p>
          <br />
          <p className="text-xl md:text-2xl leading-relaxed font-display text-gray-200">
            Like a prism that transforms a single beam into a spectrum, we transform artistic ideas into pathways for exchange, understanding, and collaboration.
          </p>
        </div>

        <div className="relative z-10 space-y-4">
          <h3 className="text-rose-gold uppercase tracking-[0.3em] text-sm mb-8">We Stand For</h3>
          {[
            "Clarity in strategy.",
            "Integrity in collaboration.",
            "Depth in cultural understanding.",
            "Boldness in artistic vision.",
            "Precision in execution.",
            "Dialogue across borders."
          ].map((text, i) => (
            <p key={i} className="text-2xl md:text-3xl font-display font-medium text-white">
              {text}
            </p>
          ))}
        </div>

        <div className="relative z-10 pt-12 space-y-6">
          <p className="text-3xl md:text-4xl font-display text-soft-violet">
            Art is a language without a border.
          </p>
          <p className="text-3xl md:text-4xl font-display text-soft-violet">
            Culture is a bridge without a passport.
          </p>
          <div className="pt-8">
            <p className="text-lg text-gray-400">
              Our mission is to make these bridges visible, accessible, and transformative.
            </p>
          </div>
        </div>

        <div className="pt-16 pb-24">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-gold to-white">
            PrismART Strategies:<br />
            Where art refracts into possibility.
          </h2>
        </div>
      </div>
    </div>
  );
}

