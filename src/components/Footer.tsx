import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-[#05060d] border-t border-white/10 py-14 mt-auto">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand & Tagline */}
          <div className="space-y-4">
            <Logo showWordmark showTagline />
            <p className="text-sm text-gray-500 leading-relaxed">
              Strategic Art Consulting & Curatorial Practice across Europe,
              Japan & the United States.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white uppercase tracking-[0.3em]">
              Navigate
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-gray-400 hover:text-rose-gold transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-rose-gold transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-gray-400 hover:text-rose-gold transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/vision"
                  className="text-gray-400 hover:text-rose-gold transition-colors"
                >
                  Vision
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-gray-400 hover:text-rose-gold transition-colors"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-400 hover:text-rose-gold transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact / Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white uppercase tracking-[0.3em]">
              Connect
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Global Reach<br />
              New York • Vienna • Tokyo
            </p>
            <p className="text-sm text-gray-500">
              Response time: within two business days.
            </p>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
          <p>© {new Date().getFullYear()} PrismART Strategies. All rights reserved.</p>
          <p className="text-gray-500 mt-4 md:mt-0 uppercase tracking-[0.4em] text-xs">
            Art • Diplomacy • Strategy
          </p>
        </div>
      </div>
    </footer>
  );
}

