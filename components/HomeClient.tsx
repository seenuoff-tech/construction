'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Search,
  Building2,
  ShieldCheck,
  Users,
  Award,
  Sparkles,
  BadgePercent,
  Star,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
} from 'lucide-react';
import { UnifiedProperty, BuilderInfo } from '@/lib/property-utils';
import PropertyCard from './PropertyCard';

interface HomeClientProps {
  properties: UnifiedProperty[];
  builders: BuilderInfo[];
  localities: { name: string; count: number; image: string }[];
}

export default function HomeClient({ properties, builders, localities }: HomeClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [activePill, setActivePill] = useState<string>('All');
  const [featuredTab, setFeaturedTab] = useState<'All' | 'Apartments' | 'Villas' | 'Plots'>('All');

  // Get in touch form state
  const [contactForm, setContactForm] = useState({ name: '', email: '', mobile: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Derive deduplicated list of all property locations for the Search Bar dropdown
  const locationOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of properties) {
      const raw = (p.location || '').trim();
      if (!raw) continue;
      const key = raw.toUpperCase();
      if (!map.has(key)) {
        map.set(
          key,
          raw.replace(/\b\w+/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        );
      }
    }
    return Array.from(map.values()).sort();
  }, [properties]);

  const hasActiveFilter =
    searchQuery.trim() !== '' || activePill !== 'All' || selectedLocation !== 'All';

  const filteredSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return properties.filter((p) => {
      const matchesLocation =
        selectedLocation === 'All' ||
        p.location.trim().toUpperCase() === selectedLocation.trim().toUpperCase();

      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.builder.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.propertyType.toLowerCase().includes(q);

      let matchesPill = true;
      if (activePill === 'Apartments') matchesPill = p.propertyType === 'Apartments';
      else if (activePill === 'Villas') matchesPill = p.propertyType === 'Villas';
      else if (activePill === 'Plots') matchesPill = p.propertyType === 'Plots';
      else if (activePill === 'New Launch') matchesPill = p.category === 'new-launch';
      else if (activePill === 'Ongoing') matchesPill = p.category === 'ongoing';
      else if (activePill === 'Ready to Move') matchesPill = p.category === 'ready-to-move';

      return matchesLocation && matchesQuery && matchesPill;
    });
  }, [properties, selectedLocation, searchQuery, activePill]);

  // Featured projects: prioritize properties that have real images from Neww/public
  const featuredProjects = useMemo(() => {
    const pool =
      featuredTab === 'All'
        ? properties
        : properties.filter((p) => p.propertyType === featuredTab);
    const withImg = pool.filter((p) => p.images && p.images.length > 0);
    const withoutImg = pool.filter((p) => !p.images || p.images.length === 0);
    return [...withImg, ...withoutImg].slice(0, 6);
  }, [properties, featuredTab]);

  // New launch projects
  const newLaunchProjects = useMemo(() => {
    const pool = properties.filter((p) => p.category === 'new-launch');
    const withImg = pool.filter((p) => p.images && p.images.length > 0);
    const withoutImg = pool.filter((p) => !p.images || p.images.length === 0);
    return [...withImg, ...withoutImg].slice(0, 6);
  }, [properties]);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById('search-results-anchor');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLocalityClick = (locName: string) => {
    setSearchQuery(locName);
    setActivePill('All');
    const el = document.getElementById('search-results-anchor');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `New Website Enquiry:\nName: ${contactForm.name}\nEmail: ${contactForm.email}\nMobile: ${contactForm.mobile}\nMessage: ${contactForm.message}`;
    window.open(`https://wa.me/919363726148?text=${encodeURIComponent(msg)}`, '_blank');
    setFormSubmitted(true);
    setContactForm({ name: '', email: '', mobile: '', message: '' });
  };

  const scrollContainer = (id: string, dir: 'left' | 'right') => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollBy({ left: dir === 'left' ? -360 : 360, behavior: 'smooth' });
    }
  };

  return (
    <main className="min-h-screen bg-white pt-16 md:pt-28">
      {/* 1. HERO & UNIFIED SEARCH BANNER */}
      <section className="relative py-20 md:py-28 px-4 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Chennai Real Estate"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0d1f52]/80" />

        <div className="relative z-10 max-w-5xl mx-auto text-center text-white">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-3">
            Real Estate Consultants In Chennai For Buying, Selling &amp; Investing
          </h1>
          <div className="w-20 h-1 bg-[#FBB150] mx-auto mb-6 rounded-full" />

          <p className="text-sm md:text-base text-blue-100/90 max-w-3xl mx-auto mb-3 leading-relaxed">
            Finding the right property doesn&apos;t have to be complicated. At Avishtra Realtors, we help you discover the right homes, residential projects, and investment opportunities across Chennai.
          </p>
          <p className="text-sm md:text-base font-semibold text-[#FBB150] mb-8">
            Let&apos;s find the right property for you.
          </p>

          {/* Search Bar */}
          <form
            onSubmit={handleQuickSearch}
            className="bg-white rounded-lg p-1.5 shadow-2xl max-w-3xl mx-auto flex flex-col sm:flex-row items-stretch gap-1.5 mb-5"
          >
            <select
              value={selectedLocation}
              onChange={(e) => {
                setSelectedLocation(e.target.value);
                const el = document.getElementById('search-results-anchor');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-gray-50 text-gray-800 text-sm font-semibold px-4 py-3 rounded border border-gray-200 focus:outline-none sm:w-52"
            >
              <option value="All">All Locations</option>
              {locationOptions.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by: Project Name / Builder / Location"
              className="flex-1 px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
            />

            <button
              type="submit"
              aria-label="Search Properties"
              className="bg-[#FBB150] hover:bg-[#e59b38] text-white font-bold px-6 py-3 rounded flex items-center justify-center gap-2 transition-colors"
            >
              <Search className="w-5 h-5" />
              <span className="sm:hidden">Search</span>
            </button>
          </form>

          {/* 7 Quick Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
            {[
              { label: 'All', value: 'All' },
              { label: 'Apartment', value: 'Apartments' },
              { label: 'Villa', value: 'Villas' },
              { label: 'Plots', value: 'Plots' },
              { label: 'New Launch', value: 'New Launch' },
              { label: 'Ongoing', value: 'Ongoing' },
              { label: 'Ready to Move', value: 'Ready to Move' },
            ].map((pill) => {
              const active = activePill === pill.value;
              return (
                <button
                  key={pill.value}
                  type="button"
                  onClick={() => {
                    setActivePill(pill.value);
                    const el = document.getElementById('search-results-anchor');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`px-4 py-2 rounded text-xs md:text-sm font-semibold transition-all shadow-sm ${
                    active
                      ? 'bg-[#FBB150] text-white'
                      : 'bg-white text-[#142B6D] hover:bg-[#FBB150] hover:text-white'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* DYNAMIC SEARCH / FILTER RESULTS (shown when searching or pill clicked) */}
      <div id="search-results-anchor" />
      {hasActiveFilter && (
        <section className="py-12 bg-amber-50/60 border-b border-amber-100">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-[#142B6D]">
                  {activePill !== 'All' ? activePill : 'Matching Properties'}
                  {selectedLocation !== 'All' ? ` in ${selectedLocation}` : ''}
                  {searchQuery.trim() ? ` — "${searchQuery}"` : ''}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Showing {filteredSearchResults.length} verified properties
                </p>
              </div>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedLocation('All');
                  setActivePill('All');
                }}
                className="px-4 py-2 rounded-lg bg-[#142B6D] text-white text-xs font-semibold hover:bg-[#1e3d94] transition-colors flex items-center gap-1.5"
              >
                <X className="w-4 h-4" />
                Clear Filter
              </button>
            </div>

            {filteredSearchResults.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center border border-gray-200">
                <p className="text-gray-600 mb-4">No properties matched your search criteria.</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedLocation('All');
                    setActivePill('All');
                  }}
                  className="px-5 py-2.5 bg-[#FBB150] text-white rounded-lg text-sm font-semibold"
                >
                  Reset Search
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredSearchResults.slice(0, 12).map((prop) => (
                  <PropertyCard key={`${prop.propertyType}-${prop.slug}`} property={prop} />
                ))}
              </div>
            )}

            {filteredSearchResults.length > 12 && (
              <div className="text-center mt-8">
                <Link
                  href="/projects"
                  className="inline-block px-6 py-3 bg-[#142B6D] text-white font-semibold text-sm rounded-lg hover:bg-[#1e3d94] transition-colors"
                >
                  View All {filteredSearchResults.length} Properties →
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 2. FEATURED PROJECTS IN CHENNAI (#eff4fd) */}
      <section className="py-16 bg-[#eff4fd]">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-[#142B6D] mb-2">
              Featured Projects In Chennai
            </h2>
            <div className="w-16 h-1 bg-[#FBB150] mx-auto rounded-full mb-6" />

            {/* Category Tabs */}
            <div className="inline-flex flex-wrap justify-center gap-2">
              {(['All', 'Apartments', 'Villas', 'Plots'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFeaturedTab(tab)}
                  className={`px-5 py-2 rounded-md text-sm font-semibold transition-colors ${
                    featuredTab === tab
                      ? 'bg-[#FBB150] text-white shadow'
                      : 'bg-white text-[#142B6D] hover:bg-gray-100'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((prop) => (
              <PropertyCard key={`feat-${prop.propertyType}-${prop.slug}`} property={prop} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/projects"
              className="inline-block px-7 py-3 bg-[#142B6D] hover:bg-[#1e3d94] text-white text-sm font-semibold rounded-lg shadow transition-colors"
            >
              Explore All {properties.length} Properties →
            </Link>
          </div>
        </div>
      </section>

      {/* 3. NEW LAUNCH PROJECTS IN CHENNAI (white) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-[#142B6D] mb-2">
              New Launch Projects In Chennai
            </h2>
            <div className="w-16 h-1 bg-[#FBB150] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newLaunchProjects.map((prop) => (
              <PropertyCard key={`new-${prop.propertyType}-${prop.slug}`} property={prop} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/apartments/new-launches"
              className="inline-block px-7 py-3 border-2 border-[#142B6D] text-[#142B6D] hover:bg-[#142B6D] hover:text-white text-sm font-semibold rounded-lg transition-colors"
            >
              View All New Launches →
            </Link>
          </div>
        </div>
      </section>

      {/* 4. BROWSE BY LOCALITIES (white) */}
      <section id="localities" className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#142B6D] mb-2">
                Browse By Localities
              </h2>
              <div className="w-16 h-1 bg-[#FBB150] rounded-full" />
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => scrollContainer('localities-scroll', 'left')}
                aria-label="Previous Localities"
                className="w-9 h-9 rounded-full bg-[#FBB150] text-white flex items-center justify-center hover:bg-[#e59b38] shadow"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollContainer('localities-scroll', 'right')}
                aria-label="Next Localities"
                className="w-9 h-9 rounded-full bg-[#FBB150] text-white flex items-center justify-center hover:bg-[#e59b38] shadow"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            id="localities-scroll"
            className="flex gap-5 overflow-x-auto no-scrollbar pb-2 scroll-smooth"
          >
            {localities.slice(0, 14).map((loc) => (
              <button
                key={loc.name}
                onClick={() => handleLocalityClick(loc.name)}
                className="relative min-w-[260px] md:min-w-[300px] h-52 rounded-xl overflow-hidden shadow-md group text-left shrink-0"
              >
                <img
                  src={loc.image}
                  alt={loc.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-lg font-bold">{loc.name}</h3>
                  <p className="text-xs text-[#FBB150] font-semibold flex items-center gap-1 mt-0.5">
                    <Building2 className="w-3.5 h-3.5" />
                    {loc.count} {loc.count === 1 ? 'Property' : 'Properties'}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US (#eff4fd) */}
      <section className="py-16 bg-[#eff4fd]">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#142B6D] mb-2">
              Why Choose Us
            </h2>
            <div className="w-16 h-1 bg-[#FBB150] rounded-full mb-3" />
            <p className="text-sm text-gray-600">
              Here&apos;s why families and investors trust Avishtra Realtors for their dream properties in Chennai.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: 'RERA & DTCP Verified',
                sub: '100% Approved Projects',
              },
              {
                icon: BadgePercent,
                title: 'ZERO Brokerage',
                sub: 'On New Developer Projects',
              },
              {
                icon: Users,
                title: 'Expert Advisory',
                sub: 'Dedicated Property Consultants',
              },
              {
                icon: Sparkles,
                title: '100% Transparency',
                sub: 'Clear Pricing & Documentation',
              },
              {
                icon: Award,
                title: 'Top Chennai Builders',
                sub: '20+ Leading Developers',
              },
              {
                icon: CheckCircle2,
                title: 'End-to-End Support',
                sub: 'Site Visit to Registration',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg border border-gray-100 flex items-center gap-4 transition-shadow"
              >
                <div className="w-14 h-14 rounded-xl bg-[#eff4fd] text-[#142B6D] flex items-center justify-center shrink-0">
                  <item.icon className="w-7 h-7 text-[#FBB150]" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#142B6D]">{item.title}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TRUSTED REAL ESTATE PARTNER + GET IN TOUCH FORM (white) */}
      <section id="contact-form" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-[#142B6D]">
              Your Trusted Real Estate Partner In Chennai
            </h2>
            <div className="w-16 h-1 bg-[#FBB150] rounded-full" />
            <p className="text-sm md:text-base text-gray-700 leading-relaxed pt-2">
              Looking to buy or invest in a property in Chennai? Avishtra Realtors brings together local market knowledge, builder partnerships, and honest guidance to help you make informed real estate decisions.
            </p>
            <p className="text-sm font-bold text-[#142B6D] pt-2">
              Explore the right property with Avishtra Realtors:
            </p>
            <ul className="space-y-2.5 text-sm text-gray-700 list-disc pl-5">
              <li>
                <strong className="text-[#142B6D]">Apartments &amp; Flats:</strong> Curated residential apartments across OMR, ECR, Pallavaram, Madhavaram, Porur, and Central Chennai.
              </li>
              <li>
                <strong className="text-[#142B6D]">Villas &amp; Row Houses:</strong> Luxury gated-community villas in Siruseri, Kovalam, Akkarai, Padur, and Vengambakkam.
              </li>
              <li>
                <strong className="text-[#142B6D]">Residential Plots:</strong> CMDA &amp; DTCP approved villa plots across Thiruporur, Kelambakkam, Chengalpattu, Oragadam, and Mahindra World City.
              </li>
              <li>
                <strong className="text-[#142B6D]">New Launch &amp; Pre-Launch Deals:</strong> Early-bird pricing and exclusive EOI benefits from Grade-A builders.
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl shadow-xl p-7 md:p-8 border border-gray-100">
              <h3 className="text-2xl font-bold text-[#142B6D] mb-1">Get In Touch</h3>
              <div className="w-12 h-1 bg-[#FBB150] rounded-full mb-6" />

              {formSubmitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                  <p className="font-bold text-emerald-800">Thank you for contacting us!</p>
                  <p className="text-xs text-emerald-700 mt-1">Our property expert will get back to you shortly.</p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="mt-4 text-xs font-semibold text-[#142B6D] underline"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <input
                    type="text"
                    required
                    placeholder="Name *"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FBB150]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email *"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FBB150]"
                  />
                  <div className="flex">
                    <span className="px-3 py-3 text-sm bg-gray-100 border border-r-0 border-gray-200 rounded-l-lg text-gray-700 font-semibold">
                      🇮🇳 +91
                    </span>
                    <input
                      type="tel"
                      required
                      placeholder="Mobile *"
                      value={contactForm.mobile}
                      onChange={(e) => setContactForm({ ...contactForm, mobile: e.target.value })}
                      className="flex-1 px-4 py-3 text-sm border border-gray-200 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-[#FBB150]"
                    />
                  </div>
                  <textarea
                    rows={3}
                    required
                    placeholder="Message * (e.g., Looking for 3 BHK in OMR)"
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FBB150]"
                  />
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#FBB150] hover:bg-[#e59b38] text-white font-bold text-sm rounded-lg shadow transition-colors"
                  >
                    Submit
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 8. HAPPY CUSTOMERS (white) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#142B6D] mb-2">
              Happy Customers
            </h2>
            <div className="w-16 h-1 bg-[#FBB150] mx-auto rounded-full mb-3" />
            <p className="text-sm text-gray-500 max-w-xl mx-auto">
              Helping families discover verified homes and investment plots across Chennai with zero hidden surprises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Karthik Subramanian',
                project: 'Bought 3 BHK in OMR',
                quote:
                  'Avishtra Realtors helped us compare 5 builders along OMR in a single weekend. Transparent pricing and smooth documentation from site visit to booking.',
              },
              {
                name: 'Priya Narayanan',
                project: 'Bought Villa Plot in Kelambakkam',
                quote:
                  'They explained all DTCP and RERA approvals clearly and arranged direct builder meetings with zero brokerage. Highly recommended for Chennai buyers.',
              },
              {
                name: 'Arvind Rajagopal',
                project: 'Invested in New Launch Apartment',
                quote:
                  'Very knowledgeable team on upcoming Chennai micro-markets. Got us early-launch pricing and guided our bank loan process smoothly.',
              },
            ].map((review) => (
              <div
                key={review.name}
                className="bg-[#eff4fd] rounded-xl p-6 border border-blue-100 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#FBB150] mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed mb-4">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <div className="border-t border-blue-200/60 pt-3">
                  <p className="font-bold text-sm text-[#142B6D]">{review.name}</p>
                  <p className="text-xs text-gray-500">{review.project}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CREDIBILITY STATS STRIP (#eff4fd) */}
      <section className="py-12 bg-[#eff4fd] border-t border-blue-100">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-3xl md:text-4xl font-bold text-[#142B6D]">{properties.length}+</p>
            <p className="text-xs font-bold tracking-wider text-[#FBB150] uppercase mt-1">
              Properties Listed
            </p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold text-[#142B6D]">{localities.length}+</p>
            <p className="text-xs font-bold tracking-wider text-[#FBB150] uppercase mt-1">
              Locations Covered
            </p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold text-[#142B6D]">{builders.length}+</p>
            <p className="text-xs font-bold tracking-wider text-[#FBB150] uppercase mt-1">
              Partner Builders
            </p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold text-[#142B6D]">100%</p>
            <p className="text-xs font-bold tracking-wider text-[#FBB150] uppercase mt-1">
              Zero Brokerage
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
