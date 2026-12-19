import React from 'react';
import { 
  Sparkles, 
  Milk, 
  Cookie, 
  Coffee, 
  Utensils, 
  Apple, 
  ShieldCheck,
  Candy,
  Package,
  Pill
} from 'lucide-react';

const ICON_MAP = {
  Sparkles,
  Milk,
  Cookie,
  Coffee,
  Utensils,
  Apple,
  ShieldCheck,
  Candy,
  Package,
  Pill
};

export default function CategoryPills({ categories, activeCategory, onSelectCategory }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
      {categories.map((cat) => {
        const IconComponent = ICON_MAP[cat.icon] || Sparkles;
        const isActive = activeCategory === cat.id;

        return (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex-shrink-0 ${
              isActive
                ? 'bg-slate-900 text-white shadow-md shadow-slate-900/10 scale-[1.02]'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80 hover:text-slate-900'
            }`}
          >
            <IconComponent className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
            <span>{cat.name}</span>
          </button>
        );
      })}
    </div>
  );
}
