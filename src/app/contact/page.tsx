import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { MapPinned, PhoneCall, Mail, Quote } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | PrismART Strategies",
  description:
    "Reach PrismART Strategies for strategic art consulting, curatorial practice, and cultural diplomacy engagements.",
};

const contactHighlights = [
  {
    title: "Headquarters",
    description: "New York • Vienna",
    icon: MapPinned,
  },
  {
    title: "Direct Line",
    description: "+43 664 386 2681",
    icon: PhoneCall,
  },
  {
    title: "Email",
    description: "aidabalamaci@prismart.com",
    icon: Mail,
  },
];

const testimonial = {
  quote:
    "Aida translates complex institutional goals into clear cultural strategies. Her diplomatic precision is matched by curatorial sensitivity.",
  author: "Director, International Cultural Coalition",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen text-white relative overflow-hidden">
      <div className="absolute inset-0 prism-blur-bg opacity-80"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#03040b]/45 via-[#05060d]/55 to-[#05060d]/70"></div>
      <div className="relative pt-32 pb-16 px-4 text-center">
        <div className="border-b border-white/10 pb-12">
          <p className="text-rose-gold uppercase tracking-[0.4em] text-xs mb-4">
            Contact
          </p>
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
            Reach PrismART Strategies
          </h1>
          <p className="text-gray-300 max-w-3xl mx-auto">
            Share your vision, initiative, or collaboration proposal. We work
            with cultural institutions, galleries, foundations, embassies, and
            artists across Europe, Japan, and the United States.
          </p>
        </div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 py-16 grid lg:grid-cols-[1fr,1.1fr] gap-12">
        <div className="space-y-10">
          <div className="space-y-4">
            <h2 className="text-3xl font-display font-semibold">
              Strategic touchpoints
            </h2>
            <p className="text-gray-400 leading-relaxed">
              Whether you are planning a cross-continental exhibition, seeking
              curatorial partnership, or developing cultural diplomacy
              initiatives, this is the dedicated channel to begin the
              conversation.
            </p>
          </div>

          <div className="grid gap-6">
            {contactHighlights.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="flex items-start space-x-4 border border-white/10 p-5 rounded-2xl bg-white/5"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-opaline-green">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-gray-500">
                    {title}
                  </p>
                  <p className="text-lg text-white mt-1">{description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="glass-panel border border-white/10 p-6 rounded-3xl space-y-4">
            <h3 className="text-xl font-display">Typical collaborations</h3>
            <ul className="text-gray-300 space-y-2 text-sm uppercase tracking-[0.2em]">
              <li>• Exhibition & program development</li>
              <li>• Cultural diplomacy initiatives</li>
              <li>• Strategic market entry</li>
              <li>• Artist representation</li>
              <li>• Residency & partnership scouting</li>
            </ul>
            <Link
              href="mailto:tesfishdillon@gmail.com"
              className="inline-flex text-sm text-rose-gold hover:text-white transition-colors"
            >
              Prefer email? hello@prismartstrategies.com
            </Link>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel rounded-[32px] border border-white/10 p-8">
            <ContactForm />
          </div>
          <div className="glass-panel rounded-[24px] border border-white/10 p-6 text-center space-y-4">
            <Quote className="w-8 h-8 mx-auto text-rose-gold" />
            <p className="text-lg font-display text-white">{testimonial.quote}</p>
            <p className="text-xs uppercase tracking-[0.4em] text-gray-500">
              {testimonial.author}
            </p>
          </div>
        </div>
      </div>
      <div className="relative text-center text-sm text-gray-400 pb-12 space-y-2">
        <p>PrismART Strategies • New York • Vienna</p>
        <p className="uppercase tracking-[0.4em] text-white/70">
          aidabalamaci@prismart.com
        </p>
        <p className="uppercase tracking-[0.4em] text-white/60">
          +43 664 386 2681
        </p>
      </div>
    </div>
  );
}

