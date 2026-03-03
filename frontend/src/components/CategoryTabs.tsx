interface CategoryTabsProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  { label: "All", emoji: "🌾" },
  { label: "Seeds", emoji: "🌱" },
  { label: "Fertilizers", emoji: "🧪" },
  { label: "Pesticides", emoji: "🛡️" },
  { label: "Tools", emoji: "🔧" },
  { label: "Grains", emoji: "🌽" },
];

export default function CategoryTabs({ selectedCategory, onCategoryChange }: CategoryTabsProps) {
  return (
    <div className="flex flex-wrap gap-2 justify-center mb-6">
      {categories.map((cat) => (
        <button
          key={cat.label}
          onClick={() => onCategoryChange(cat.label)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            selectedCategory === cat.label
              ? "bg-forest-green text-white shadow-md"
              : "bg-white text-near-black border border-border hover:border-forest-green hover:text-forest-green"
          }`}
        >
          <span>{cat.emoji}</span>
          <span>{cat.label}</span>
        </button>
      ))}
    </div>
  );
}
