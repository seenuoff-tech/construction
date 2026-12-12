'use client';

import { useState } from 'react';
import { useScroll, useMotionValueEvent, AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import {
  Phone,
  Menu,
  X,
  ChevronDown,
  FileText,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Building2,
  Home,
  MapPin,
} from 'lucide-react';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 30);
  });

  const toggleAccordion = (item: string) => {
    setOpenAccordion(openAccordion === item ? null : item);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Dark Navy Utility Bar */}
      <div className="bg-[#142B6D] text-white text-xs py-2 px-4 lg:px-8 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-6 h-6 rounded bg-white/10 hover:bg-[#FBB150] hover:text-[#142B6D] flex items-center justify-center transition-colors"
            >
              <Facebook className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-6 h-6 rounded bg-white/10 hover:bg-[#FBB150] hover:text-[#142B6D] flex items-center justify-center transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-6 h-6 rounded bg-white/10 hover:bg-[#FBB150] hover:text-[#142B6D] flex items-center justify-center transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-6 h-6 rounded bg-white/10 hover:bg-[#FBB150] hover:text-[#142B6D] flex items-center justify-center transition-colors"
            >
              <Youtube className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="flex items-center space-x-6 font-medium">
            <Link
              href="/post-requirement"
              className="flex items-center gap-1.5 hover:text-[#FBB150] transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-[#FBB150]" />
              <span>Post Requirement</span>
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-1.5 hover:text-[#FBB150] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#FBB150]" />
              <span>Contact us</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main White Sticky Navbar */}
      <nav
        className={`bg-white transition-shadow duration-300 border-b border-gray-100 ${
          isScrolled ? 'shadow-md' : 'shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 lg:h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <img
              src="/img/logo.png"
              alt="Avishtra Realtors"
              className="h-11 lg:h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-7 text-[13px] font-semibold tracking-wider text-[#142B6D]">
            <Link href="/about" className="hover:text-[#FBB150] transition-colors uppercase py-2">
              About Us
            </Link>

            {/* Properties Megamenu Dropdown */}
            <div className="relative group">
              <Link
                href="/projects"
                className="flex items-center gap-1 hover:text-[#FBB150] transition-colors uppercase py-6"
              >
                <span>Properties</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </Link>
              <div className="absolute top-full left-1/2 -translate-x-1/2 hidden group-hover:grid grid-cols-3 gap-6 bg-white p-6 w-[560px] border border-gray-100 rounded-b-xl shadow-2xl z-50">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#142B6D] border-b border-gray-100 pb-2 mb-2 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-[#FBB150]" />
                    Apartments
                  </h4>
                  <ul className="space-y-1.5 text-sm font-normal text-gray-600">
                    <li>
                      <Link href="/apartments/new-launches" className="block py-1 hover:text-[#FBB150]">
                        New Launches
                      </Link>
                    </li>
                    <li>
                      <Link href="/apartments/ongoing" className="block py-1 hover:text-[#FBB150]">
                        Ongoing / Under Construction
                      </Link>
                    </li>
                    <li>
                      <Link href="/apartments/ready-to-move" className="block py-1 hover:text-[#FBB150]">
                        Ready to Move
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#142B6D] border-b border-gray-100 pb-2 mb-2 flex items-center gap-1.5">
                    <Home className="w-3.5 h-3.5 text-[#FBB150]" />
                    Villas
                  </h4>
                  <ul className="space-y-1.5 text-sm font-normal text-gray-600">
                    <li>
                      <Link href="/villas/new-launches" className="block py-1 hover:text-[#FBB150]">
                        New Launches
                      </Link>
                    </li>
                    <li>
                      <Link href="/villas/ongoing" className="block py-1 hover:text-[#FBB150]">
                        Ongoing Villas
                      </Link>
                    </li>
                    <li>
                      <Link href="/villas/ready-to-move" className="block py-1 hover:text-[#FBB150]">
                        Ready to Move
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#142B6D] border-b border-gray-100 pb-2 mb-2 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#FBB150]" />
                    Plots & All
                  </h4>
                  <ul className="space-y-1.5 text-sm font-normal text-gray-600">
                    <li>
                      <Link href="/plots" className="block py-1 hover:text-[#FBB150]">
                        Residential Plots
                      </Link>
                    </li>
                    <li>
                      <Link href="/projects" className="block py-1 font-semibold text-[#142B6D] hover:text-[#FBB150]">
                        All Properties →
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <Link href="/services" className="hover:text-[#FBB150] transition-colors uppercase py-2">
              Services
            </Link>
            <Link href="/#localities" className="hover:text-[#FBB150] transition-colors uppercase py-2">
              Locations
            </Link>
            <Link href="/contact" className="hover:text-[#FBB150] transition-colors uppercase py-2">
              Contact Us
            </Link>
          </div>

          {/* Right CTA Phone Button */}
          <div className="flex items-center gap-2">
            <a
              href="tel:+919363726148"
              className="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-[#FBB150] hover:bg-[#e59b38] text-white text-xs lg:text-sm font-bold rounded-md shadow transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>+91 93637 26148</span>
            </a>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-md bg-[#FBB150] text-white hover:bg-[#e59b38] transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-gray-200 shadow-xl overflow-hidden max-h-[80vh] overflow-y-auto"
          >
            <div className="px-6 py-5 space-y-3 text-sm font-semibold text-[#142B6D]">
              <Link href="/about" onClick={() => setIsMenuOpen(false)} className="block py-2 border-b border-gray-100">
                About Us
              </Link>

              <div className="border-b border-gray-100 pb-2">
                <button
                  onClick={() => toggleAccordion('apartments')}
                  className="w-full flex items-center justify-between py-2"
                >
                  <span>Apartments</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordion === 'apartments' ? 'rotate-180' : ''}`} />
                </button>
                {openAccordion === 'apartments' && (
                  <div className="pl-4 space-y-2 py-2 font-normal text-gray-600">
                    <Link href="/apartments/new-launches" onClick={() => setIsMenuOpen(false)} className="block py-1">New Launches</Link>
                    <Link href="/apartments/ongoing" onClick={() => setIsMenuOpen(false)} className="block py-1">Ongoing</Link>
                    <Link href="/apartments/ready-to-move" onClick={() => setIsMenuOpen(false)} className="block py-1">Ready to Move</Link>
                  </div>
                )}
              </div>

              <div className="border-b border-gray-100 pb-2">
                <button
                  onClick={() => toggleAccordion('villas')}
                  className="w-full flex items-center justify-between py-2"
                >
                  <span>Villas</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordion === 'villas' ? 'rotate-180' : ''}`} />
                </button>
                {openAccordion === 'villas' && (
                  <div className="pl-4 space-y-2 py-2 font-normal text-gray-600">
                    <Link href="/villas/new-launches" onClick={() => setIsMenuOpen(false)} className="block py-1">New Launches</Link>
                    <Link href="/villas/ongoing" onClick={() => setIsMenuOpen(false)} className="block py-1">Ongoing</Link>
                    <Link href="/villas/ready-to-move" onClick={() => setIsMenuOpen(false)} className="block py-1">Ready to Move</Link>
                  </div>
                )}
              </div>

              <Link href="/plots" onClick={() => setIsMenuOpen(false)} className="block py-2 border-b border-gray-100">
                Plots
              </Link>
              <Link href="/projects" onClick={() => setIsMenuOpen(false)} className="block py-2 border-b border-gray-100">
                All Properties
              </Link>
              <Link href="/services" onClick={() => setIsMenuOpen(false)} className="block py-2 border-b border-gray-100">
                Services
              </Link>
              <Link href="/post-requirement" onClick={() => setIsMenuOpen(false)} className="block py-2 border-b border-gray-100">
                Post Requirement
              </Link>
              <Link href="/contact" onClick={() => setIsMenuOpen(false)} className="block py-2">
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
