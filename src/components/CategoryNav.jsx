import React from 'react';
import { categories } from '../data/products';
import { 
  LayoutGrid, Flame, Bath, Shirt, Sparkles, UtensilsCrossed, Home 
} from 'lucide-react';

const iconMap = {
  LayoutGrid,
  Flame,
  Bath,
  Shirt,
  Sparkles,
  UtensilsCrossed,
  Home
};

export default function CategoryNav({ selectedCategory, onSelectCategory }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none py-1">
      {categories.map((cat) => {
        const IconComponent = iconMap[cat.icon] || LayoutGrid;
        const isSelected = selectedCategory === cat.id;
        
        return (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all duration-200 shrink-0 ${
              isSelected
                ? 'bg-[#0A3B8B] text-white shadow-md shadow-blue-900/25 scale-105'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200/90 hover:border-slate-300'
            }`}
          >
            <IconComponent className={`w-4 h-4 ${isSelected ? 'text-[#FFD100]' : 'text-slate-500'}`} />
            <span>{cat.name}</span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
              isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
            }`}>
              {cat.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
