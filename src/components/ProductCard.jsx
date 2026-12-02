import React from 'react';
import { Phone, Eye, Sparkles, CheckCircle2 } from 'lucide-react';
import { companyInfo } from '../data/company';

export default function ProductCard({ product, onSelectProduct, onOrderClick }) {
  return (
    <article className="group relative bg-white rounded-3xl border border-slate-200/90 hover:border-[#D31027]/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1">
      
      {/* Top badges (non-overlapping header bar) */}
      <div className="px-4 pt-4 pb-2 bg-gradient-to-b from-slate-50/90 to-slate-50/70 flex items-center justify-between gap-1">
        {product.badge ? (
          <span className="bg-[#D31027] text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-xs uppercase tracking-wider">
            {product.badge}
          </span>
        ) : (
          <span className="bg-[#0A3B8B] text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-xs uppercase tracking-wider">
            Ý 100%
          </span>
        )}
        
        {/* Origin Tag */}
        <div className="flex items-center gap-1 bg-white/90 backdrop-blur-md px-2 py-0.5 rounded-full shadow-xs border border-slate-200 shrink-0">
          <div className="flex gap-0.5 w-3.5 h-2.5 rounded-xs overflow-hidden">
            <span className="w-1/3 bg-[#009246]" />
            <span className="w-1/3 bg-white" />
            <span className="w-1/3 bg-[#CE2B37]" />
          </div>
          <span className="text-[9px] font-extrabold text-slate-700 tracking-wider">
            Ý
          </span>
        </div>
      </div>

      {/* Product Image Area */}
      <div 
        onClick={() => onSelectProduct(product)}
        className="relative h-60 sm:h-64 w-full px-6 pb-6 pt-2 bg-gradient-to-b from-slate-50/70 to-white flex items-center justify-center cursor-pointer overflow-hidden"
      >
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain filter drop-shadow-md group-hover:scale-108 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Quick View overlay on hover */}
        <div className="absolute inset-0 bg-[#002D72]/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="bg-white text-slate-900 text-xs font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <Eye className="w-3.5 h-3.5 text-[#D31027]" />
            Xem Chi Tiết
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3.5 border-t border-slate-100">
        <div>
          {/* Category & Scent */}
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 mb-1.5">
            <span className="text-[#0A3B8B] font-bold uppercase tracking-wider text-[10px] bg-blue-50 px-2 py-0.5 rounded-md">
              {product.categoryName}
            </span>
            <span className="text-slate-500 text-[11px] font-bold text-emerald-700">
              {product.capacity}
            </span>
          </div>

          {/* Title Vietnamese */}
          <h3 
            onClick={() => onSelectProduct(product)}
            className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#D31027] transition-colors line-clamp-2 cursor-pointer leading-snug"
          >
            {product.title}
          </h3>

          {/* Italian Name */}
          <p className="text-[11px] font-medium italic text-slate-400 mt-1 line-clamp-1">
            {product.italianName}
          </p>

          {/* Scent & Fragrance */}
          <div className="mt-2 text-xs text-slate-600 flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-400">Mùi hương:</span>
            <span className="text-[11px] font-semibold text-slate-700 truncate">{product.scent}</span>
          </div>

          {/* Short Description */}
          <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
            {product.shortDesc}
          </p>
        </div>

        {/* Suitable Surfaces Pills */}
        <div className="pt-2 flex flex-wrap gap-1">
          {product.surfaces.slice(0, 3).map((surface, idx) => (
            <span 
              key={idx}
              className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium"
            >
              {surface}
            </span>
          ))}
          {product.surfaces.length > 3 && (
            <span className="text-[10px] bg-slate-50 text-slate-500 px-1.5 py-0.5 rounded-md font-medium">
              +{product.surfaces.length - 3}
            </span>
          )}
        </div>

        {/* Action Button: Replaces Cart with EXACT: "MUA NGAY / TƯ VẤN" */}
        <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
          <button
            onClick={() => onSelectProduct(product)}
            className="p-2.5 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
            title="Xem chi tiết sản phẩm"
          >
            <Eye className="w-4 h-4" />
          </button>

          {/* MANDATORY BUTTON TEXT: "MUA NGAY / TƯ VẤN" */}
          <button
            onClick={() => onOrderClick(product)}
            className="flex-1 flex items-center justify-center gap-2 bg-[#D31027] hover:bg-[#BA0C2F] text-white py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm shadow-sm hover:shadow-md transition-all duration-200 group/btn"
          >
            <Phone className="w-3.5 h-3.5 fill-white group-hover/btn:animate-pulse" />
            <span>MUA NGAY / TƯ VẤN</span>
          </button>
        </div>

      </div>

    </article>
  );
}
