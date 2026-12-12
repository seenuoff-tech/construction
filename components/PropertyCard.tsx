import Link from 'next/link';
import { Maximize2, LayoutGrid, MapPin, CheckCircle2 } from 'lucide-react';
import { UnifiedProperty, formatDisplayPrice } from '@/lib/property-utils';

interface PropertyCardProps {
  property: UnifiedProperty;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const imgSrc =
    property.images && property.images.length > 0
      ? property.images[0]
      : '/default-building.jpg';

  const statusLabel =
    property.category === 'new-launch'
      ? 'New Launch'
      : property.category === 'ready-to-move'
      ? property.propertyType === 'Plots'
        ? 'Ready to Build'
        : 'Ready to Move'
      : 'Ongoing';

  const waMessage = `Hi, I am interested in ${property.name} (${property.propertyType}) at ${property.location}. Could you share more details?`;
  const waLink = `https://wa.me/919363726148?text=${encodeURIComponent(waMessage)}`;

  const showConfig =
    property.propertyType !== 'Plots' &&
    property.type &&
    property.type !== 'Various';

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl border border-gray-100 transition-all duration-300 flex flex-col group">
      {/* Top Image Container */}
      <Link href={property.href} className="relative h-52 overflow-hidden block">
        <img
          src={imgSrc}
          alt={property.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />

        {/* Top-Left Pills: RERA + Type */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {property.reraApproved && (
            <span className="inline-flex items-center gap-1 bg-white text-emerald-700 text-[11px] font-semibold px-2.5 py-1 rounded-full shadow">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Rera Approved
            </span>
          )}
          <span className="bg-[#142B6D] text-white text-[11px] font-semibold px-2.5 py-1 rounded-full shadow">
            {property.propertyType}
          </span>
        </div>

        {/* Top-Right Pill: Status */}
        <span className="absolute top-3 right-3 bg-gray-900/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full shadow">
          {statusLabel}
        </span>

        {/* Bottom-Left Location Overlay */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center gap-1.5 text-white text-xs font-medium drop-shadow">
          <MapPin className="w-3.5 h-3.5 text-[#FBB150] shrink-0" />
          <span className="truncate">{property.location || 'Chennai'}</span>
        </div>
      </Link>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-1">
        <Link href={property.href} className="hover:text-[#142B6D] transition-colors">
          <h3 className="text-lg font-bold text-[#142B6D] leading-snug mb-1 line-clamp-1">
            {property.name}
          </h3>
        </Link>

        <p className="text-xs font-semibold text-[#d97706] mb-3">
          By: {property.builder}
        </p>

        {/* Area & Configuration */}
        <div className="grid grid-cols-2 gap-3 py-3 border-t border-b border-gray-100 mb-4 text-xs">
          <div>
            <p className="text-gray-400 mb-0.5">Area:</p>
            <p className="font-semibold text-gray-800 flex items-center gap-1 truncate">
              <Maximize2 className="w-3.5 h-3.5 text-[#142B6D] shrink-0" />
              <span className="truncate">
                {property.sizeRange && property.sizeRange !== 'Various Sizes'
                  ? /sq\.?ft/i.test(property.sizeRange)
                    ? property.sizeRange
                    : `${property.sizeRange} Sq.ft`
                  : 'Various Sizes'}
              </span>
            </p>
          </div>

          {showConfig ? (
            <div>
              <p className="text-gray-400 mb-0.5">Configuration:</p>
              <p className="font-semibold text-gray-800 flex items-center gap-1 truncate">
                <LayoutGrid className="w-3.5 h-3.5 text-[#142B6D] shrink-0" />
                <span className="truncate">
                  {/bhk|studio|villa|pent/i.test(property.type)
                    ? property.type
                    : `${property.type} BHK`}
                </span>
              </p>
            </div>
          ) : (
            <div>
              <p className="text-gray-400 mb-0.5">Approvals:</p>
              <p className="font-semibold text-gray-800 truncate">
                {property.approvals || 'DTCP / RERA'}
              </p>
            </div>
          )}
        </div>

        {/* Footer: Price + WhatsApp Circle Button */}
        <div className="flex items-center justify-between mt-auto gap-2">
          <p className="text-lg font-bold text-[#142B6D] truncate">
            {formatDisplayPrice(property.price)}
          </p>

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            title="Enquire on WhatsApp"
            className="w-9 h-9 rounded-full bg-[#25D366] hover:bg-[#1ebe57] text-white flex items-center justify-center shadow-sm hover:scale-110 transition-transform shrink-0"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-current">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
