'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  MapPin,
  Building2,
  Maximize2,
  LayoutGrid,
  ShieldCheck,
  Calendar,
  Layers,
  Compass,
  Users,
  Phone,
  FileDown,
  CheckCircle2,
} from 'lucide-react';
import { UnifiedProperty, BuilderInfo, formatDisplayPrice } from '@/lib/property-utils';

interface PropertyDetailClientProps {
  property: UnifiedProperty;
  builderInfo?: BuilderInfo;
  backHref: string;
  backLabel: string;
}

export default function PropertyDetailClient({
  property,
  builderInfo,
  backHref,
  backLabel,
}: PropertyDetailClientProps) {
  const gallery =
    property.images && property.images.length > 0
      ? property.images
      : ['/default-building.jpg'];

  const [activeImage, setActiveImage] = useState(gallery[0]);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const statusLabel =
    property.category === 'new-launch'
      ? 'New Launch'
      : property.category === 'ready-to-move'
      ? property.propertyType === 'Plots'
        ? 'Ready to Build'
        : 'Ready to Move'
      : 'Ongoing';

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Enquiry for ${property.name} (${property.propertyType} - ${property.location}):\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nMessage: ${form.message}`;
    window.open(`https://wa.me/919363726148?text=${encodeURIComponent(msg)}`, '_blank');
    setSent(true);
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  const specs = [
    { icon: Building2, label: 'Builder', value: property.builder },
    { icon: Layers, label: 'Property Type', value: property.propertyType },
    { icon: LayoutGrid, label: 'Configuration', value: property.type },
    { icon: Maximize2, label: 'Unit Size / Area', value: property.sizeRange },
    { icon: MapPin, label: 'Location', value: property.location },
    { icon: ShieldCheck, label: 'Approvals', value: property.approvals },
    { icon: Calendar, label: 'Possession / Status', value: `${property.handOverDate} (${statusLabel})` },
    { icon: Layers, label: 'Total Project Size', value: property.projectSize || '—' },
    { icon: Users, label: 'Total Units', value: property.totalUnits || '—' },
    { icon: Building2, label: 'Floors / Structure', value: property.floors || '—' },
    { icon: Compass, label: 'Facing', value: property.facing || '—' },
  ].filter((s) => s.value && s.value !== '—');

  return (
    <main className="bg-[#eff4fd] min-h-screen pt-24 md:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-gray-500 mb-6 flex flex-wrap items-center gap-2">
          <Link href="/" className="hover:text-[#142B6D]">Home</Link>
          <span>/</span>
          <Link href={backHref} className="hover:text-[#142B6D]">{backLabel}</Link>
          <span>/</span>
          <span className="text-[#142B6D] font-semibold">{property.name}</span>
        </nav>

        {/* Top Header Card & Image Gallery */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 md:p-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-6 mb-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-[#142B6D] text-white text-xs font-semibold">
                  {property.propertyType}
                </span>
                <span className="px-3 py-1 rounded-full bg-gray-900 text-white text-xs font-semibold">
                  {statusLabel}
                </span>
                {property.reraApproved && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5" /> RERA Approved
                  </span>
                )}
              </div>
              <h1 className="text-2xl md:text-4xl font-bold text-[#142B6D]">{property.name}</h1>
              <p className="text-sm text-gray-600 flex items-center gap-1.5 mt-1.5">
                <MapPin className="w-4 h-4 text-[#FBB150]" />
                <span>{property.location}</span>
                <span className="mx-2 text-gray-300">|</span>
                <span className="font-semibold text-[#d97706]">By: {property.builder}</span>
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-2">
              <div className="px-5 py-2.5 rounded-full bg-[#FBB150] text-white font-bold text-base md:text-lg shadow">
                Price: {formatDisplayPrice(property.price)}
              </div>
            </div>
          </div>

          {/* Gallery */}
          <div className="space-y-3">
            <div className="relative h-72 sm:h-96 md:h-[460px] rounded-xl overflow-hidden bg-gray-100">
              <img
                src={activeImage}
                alt={property.name}
                className="w-full h-full object-cover"
              />
            </div>

            {gallery.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {gallery.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`w-24 h-16 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                      activeImage === img
                        ? 'border-[#FBB150] scale-105'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${property.name} ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sticky Section Jump Nav */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 px-6 py-3 mb-8 flex flex-wrap gap-6 text-sm font-semibold text-[#142B6D]">
          <a href="#details" className="hover:text-[#FBB150] transition-colors">Project Details</a>
          <a href="#overview" className="hover:text-[#FBB150] transition-colors">Overview</a>
          {builderInfo?.intro && (
            <a href="#builder-info" className="hover:text-[#FBB150] transition-colors">About Builder</a>
          )}
          <a href="#enquire" className="hover:text-[#FBB150] transition-colors">Enquire Now</a>
        </div>

        {/* Main 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Specs + Overview + Builder Intro */}
          <div className="lg:col-span-8 space-y-8">
            {/* Project Details Grid */}
            <section id="details" className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl md:text-2xl font-bold text-[#142B6D] mb-2">
                Project Details
              </h2>
              <div className="w-12 h-1 bg-[#FBB150] rounded-full mb-6" />

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                {specs.map((item) => (
                  <div key={item.label} className="bg-[#eff4fd]/70 rounded-xl p-4 border border-blue-100/70">
                    <p className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold flex items-center gap-1.5 mb-1">
                      <item.icon className="w-3.5 h-3.5 text-[#FBB150]" />
                      {item.label}
                    </p>
                    <p className="text-sm font-bold text-[#142B6D]">{item.value}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Overview */}
            <section id="overview" className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl md:text-2xl font-bold text-[#142B6D] mb-2">
                Overview — {property.name}
              </h2>
              <div className="w-12 h-1 bg-[#FBB150] rounded-full mb-6" />

              {property.aboutText ? (
                <div className="text-gray-700 text-sm md:text-base leading-relaxed whitespace-pre-line">
                  {property.aboutText}
                </div>
              ) : (
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  {property.name} by {property.builder} is a carefully planned {property.propertyType.toLowerCase()} development located at {property.location}. Offering {property.type} configurations ranging from {property.sizeRange}, this project comes with {property.approvals} approvals. Contact our property advisors for floor plans, latest availability, and best pricing.
                </p>
              )}
            </section>

            {/* About Builder */}
            {builderInfo?.intro && (
              <section id="builder-info" className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                <h2 className="text-xl md:text-2xl font-bold text-[#142B6D] mb-2">
                  About {builderInfo.name}
                </h2>
                <div className="w-12 h-1 bg-[#FBB150] rounded-full mb-6" />
                <div className="text-gray-700 text-sm md:text-base leading-relaxed whitespace-pre-line">
                  {builderInfo.intro}
                </div>
              </section>
            )}
          </div>

          {/* Right Column: Sticky Inquiry Card & Call CTA */}
          <div id="enquire" className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 self-start">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="bg-[#142B6D] text-white p-5">
                <h3 className="text-lg font-bold">Interested In {property.projectName || property.name}?</h3>
                <p className="text-xs text-blue-100/80 mt-1">
                  Get brochure, floor plans &amp; exclusive price sheet
                </p>
              </div>

              <div className="p-6">
                {sent ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 text-center">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                    <p className="font-bold text-sm text-emerald-800">Enquiry Ready on WhatsApp!</p>
                    <button
                      onClick={() => setSent(false)}
                      className="mt-3 text-xs font-semibold text-[#142B6D] underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-3.5">
                    <input
                      type="text"
                      required
                      placeholder="Your Name *"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FBB150]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Mobile Number *"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FBB150]"
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FBB150]"
                    />
                    <textarea
                      rows={3}
                      placeholder="Message (e.g., Requesting 3 BHK price & site visit)"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FBB150]"
                    />
                    <button
                      type="submit"
                      className="w-full py-3 bg-[#FBB150] hover:bg-[#e59b38] text-white font-bold text-sm rounded-lg shadow transition-colors"
                    >
                      Request Callback
                    </button>
                  </form>
                )}

                <div className="mt-4 pt-4 border-t border-gray-100 space-y-2.5">
                  <a
                    href={`https://wa.me/919363726148?text=${encodeURIComponent(`Hi, I am interested in ${property.name} (${property.location}). Please share floor plan & price details.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-[#25D366] hover:bg-[#1ebe57] text-white font-bold text-sm rounded-lg flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Chat on WhatsApp</span>
                  </a>

                  {property.pdf && (
                    <a
                      href={property.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 border border-[#142B6D] text-[#142B6D] hover:bg-[#142B6D] hover:text-white font-bold text-sm rounded-lg flex items-center justify-center gap-2 transition-colors"
                    >
                      <FileDown className="w-4 h-4" />
                      <span>Download Brochure</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-[#142B6D] text-white rounded-2xl p-5 flex items-center gap-4 shadow-md">
              <div className="w-11 h-11 rounded-full bg-[#FBB150] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-blue-100/80">Call for the best deal</p>
                <a href="tel:+919363726148" className="text-lg font-bold text-white hover:text-[#FBB150]">
                  +91 93637 26148
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
