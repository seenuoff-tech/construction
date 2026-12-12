'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, RotateCcw } from 'lucide-react';
import { UnifiedProperty } from '@/lib/property-utils';
import PropertyCard from './PropertyCard';

interface PropertyListingClientProps {
  title: string;
  subtitle?: string;
  breadcrumbLabel: string;
  properties: UnifiedProperty[];
  showTypeFilter?: boolean;
  showStatusFilter?: boolean;
}

export default function PropertyListingClient({
  title,
  subtitle,
  breadcrumbLabel,
  properties,
  showTypeFilter = false,
  showStatusFilter = true,
}: PropertyListingClientProps) {
  const [query, setQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedBuilder, setSelectedBuilder] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');

  const builders = useMemo(
    () => ['All', ...Array.from(new Set(properties.map((p) => p.builder).filter(Boolean))).sort()],
    [properties]
  );

  const locations = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of properties) {
      const raw = (p.location || '').trim();
      if (!raw) continue;
      const key = raw.toUpperCase();
      if (!map.has(key)) {
        map.set(key, raw.replace(/\b\w+/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()));
      }
    }
    return ['All', ...Array.from(map.values()).sort()];
  }, [properties]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return properties.filter((p) => {
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.builder.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q);
      const matchType = selectedType === 'All' || p.propertyType === selectedType;
      const matchStatus =
        selectedStatus === 'All' ||
        (selectedStatus === 'New Launch' && p.category === 'new-launch') ||
        (selectedStatus === 'Ongoing' && p.category === 'ongoing') ||
        (selectedStatus === 'Ready to Move' && p.category === 'ready-to-move');
      const matchBuilder = selectedBuilder === 'All' || p.builder === selectedBuilder;
      const matchLoc =
        selectedLocation === 'All' ||
        p.location.trim().toUpperCase() === selectedLocation.trim().toUpperCase();
      return matchQ && matchType && matchStatus && matchBuilder && matchLoc;
    });
  }, [properties, query, selectedType, selectedStatus, selectedBuilder, selectedLocation]);

  const resetFilters = () => {
    setQuery('');
    setSelectedType('All');
    setSelectedStatus('All');
    setSelectedBuilder('All');
    setSelectedLocation('All');
  };

  return (
    <main className="bg-[#eff4fd] min-h-screen pt-24 md:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-gray-500 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-[#142B6D]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#142B6D] font-semibold">{breadcrumbLabel}</span>
        </nav>

        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-[#142B6D] mb-2">{title}</h1>
          <div className="w-16 h-1 bg-[#FBB150] rounded-full mb-3" />
          <p className="text-sm text-gray-600">
            {subtitle || `Showing ${filtered.length} of ${properties.length} curated properties in Chennai`}
          </p>
        </div>

        {/* Connection Point Style Horizontal Filter Bar */}
        <div className="bg-white rounded-xl p-4 md:p-5 shadow-sm border border-gray-200 mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search project or area..."
              className="w-full pl-9 pr-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FBB150]"
            />
          </div>

          {showTypeFilter && (
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#FBB150]"
            >
              <option value="All">All Property Types</option>
              <option value="Apartments">Apartments</option>
              <option value="Villas">Villas</option>
              <option value="Plots">Plots</option>
            </select>
          )}

          {showStatusFilter && (
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#FBB150]"
            >
              <option value="All">All Statuses</option>
              <option value="New Launch">New Launch</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Ready to Move">Ready to Move / Build</option>
            </select>
          )}

          <select
            value={selectedBuilder}
            onChange={(e) => setSelectedBuilder(e.target.value)}
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#FBB150]"
          >
            <option value="All">All Builders</option>
            {builders.slice(1).map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>

          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#FBB150]"
          >
            <option value="All">All Localities</option>
            {locations.slice(1).map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2.5 bg-[#142B6D] hover:bg-[#1e3d94] text-white text-sm font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border border-gray-200">
            <p className="text-gray-600 mb-4">No properties found matching your selected filters.</p>
            <button
              onClick={resetFilters}
              className="px-5 py-2.5 bg-[#FBB150] text-white text-sm font-semibold rounded-lg"
            >
              Show All Properties
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((prop) => (
              <PropertyCard key={`${prop.propertyType}-${prop.slug}`} property={prop} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
