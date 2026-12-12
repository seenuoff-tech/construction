import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0e1f52] text-white pt-16 pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand + Social */}
          <div>
            <div className="bg-white inline-block p-2.5 rounded-lg mb-4">
              <img src="/img/logo.png" alt="Avishtra Realtors" className="h-12 w-auto" />
            </div>
            <p className="text-sm text-blue-100/80 leading-relaxed mb-5">
              Trusted real estate consultants in Chennai helping families and investors find RERA-approved apartments, villas, and residential plots from top builders.
            </p>
            <div className="flex items-center space-x-2.5">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded bg-[#1877F2] flex items-center justify-center hover:opacity-90">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded bg-[#E4405F] flex items-center justify-center hover:opacity-90">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded bg-[#0A66C2] flex items-center justify-center hover:opacity-90">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded bg-[#FF0000] flex items-center justify-center hover:opacity-90">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-bold text-base text-white mb-2">Avishtra Realtors</h4>
            <div className="w-10 h-0.5 bg-[#FBB150] mb-5" />
            <ul className="space-y-2.5 text-sm text-blue-100/80">
              <li><Link href="/" className="hover:text-[#FBB150] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#FBB150] transition-colors">About Us</Link></li>
              <li><Link href="/#localities" className="hover:text-[#FBB150] transition-colors">Browse by Localities</Link></li>
              <li><Link href="/services" className="hover:text-[#FBB150] transition-colors">Services</Link></li>
              <li><Link href="/post-requirement" className="hover:text-[#FBB150] transition-colors">Post Requirement</Link></li>
              <li><Link href="/contact" className="hover:text-[#FBB150] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Properties & Projects */}
          <div>
            <h4 className="font-bold text-base text-white mb-2">Properties in Chennai</h4>
            <div className="w-10 h-0.5 bg-[#FBB150] mb-5" />
            <ul className="space-y-2.5 text-sm text-blue-100/80">
              <li><Link href="/apartments/new-launches" className="hover:text-[#FBB150] transition-colors">New Launch Apartments</Link></li>
              <li><Link href="/apartments/ongoing" className="hover:text-[#FBB150] transition-colors">Ongoing Apartments</Link></li>
              <li><Link href="/apartments/ready-to-move" className="hover:text-[#FBB150] transition-colors">Ready to Move Apartments</Link></li>
              <li><Link href="/villas/ongoing" className="hover:text-[#FBB150] transition-colors">Luxury Villas</Link></li>
              <li><Link href="/villas/new-launches" className="hover:text-[#FBB150] transition-colors">New Launch Villas</Link></li>
              <li><Link href="/plots" className="hover:text-[#FBB150] transition-colors">Residential Plots</Link></li>
              <li><Link href="/projects" className="hover:text-[#FBB150] transition-colors">All Properties</Link></li>
            </ul>
          </div>

          {/* Column 4: Address & Helpline */}
          <div>
            <h4 className="font-bold text-base text-white mb-2">Contact & Address</h4>
            <div className="w-10 h-0.5 bg-[#FBB150] mb-5" />
            <ul className="space-y-3.5 text-sm text-blue-100/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#FBB150] mt-1 shrink-0" />
                <span>Chennai, Tamil Nadu, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#FBB150] shrink-0" />
                <a href="mailto:avishtrarealtors@gmail.com" className="hover:text-[#FBB150] transition-colors">
                  avishtrarealtors@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#FBB150] shrink-0" />
                <a href="tel:+919363726148" className="hover:text-[#FBB150] transition-colors font-semibold text-white">
                  +91 93637 26148
                </a>
              </li>
            </ul>

            <div className="mt-6 bg-white/5 border border-white/10 rounded-lg p-4">
              <p className="text-xs text-blue-100/70 mb-1">Do You Have Questions?</p>
              <a href="tel:+919363726148" className="text-base font-bold text-[#FBB150] hover:underline">
                +91 93637 26148
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 text-xs text-blue-100/60">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2">
            <p>&copy; 2026 Avishtra Realtors. All Rights Reserved.</p>
            <div className="flex space-x-6">
              <Link href="/about" className="hover:text-white transition-colors">About</Link>
              <Link href="/post-requirement" className="hover:text-white transition-colors">Post Requirement</Link>
              <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
