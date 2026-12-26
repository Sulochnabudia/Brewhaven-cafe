import { useState } from "react";
import { menuItems } from "../data/menu";
import SearchBar from "../components/menu/SearchBar";
import CategoryFilter from "../components/menu/CategoryFilter";
import MenuCard from "../components/menu/MenuCard";
import EmptyState from "../components/menu/EmptyState";
import Reveal from "../components/Reveal";


const CATEGORIES = ["All", "Coffee", "Snacks", "Desserts"];

export default function MenuPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const cleanSearch = search.trim().toLowerCase();

  const visibleItems = menuItems.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(cleanSearch) ||
      item.description.toLowerCase().includes(cleanSearch);

    return matchesCategory && matchesSearch;
  });

  const handleClearFilters = () => {
    setSearch("");
    setSelectedCategory("All");
  };

  return (
    <main className="menu-page">
      <header className="menu-header">
        <h1>Our Menu</h1>
        <p>Fresh coffee and snacks, made every day</p>
      </header>

      <SearchBar search={search} onSearchChange={setSearch} />

      <div className="menu-controls">
        <CategoryFilter
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <p className="result-count">
          Showing {visibleItems.length} {visibleItems.length === 1 ? "item" : "items"}
        </p>
      </div>

      {visibleItems.length === 0 ? (
        <EmptyState onClearFilters={handleClearFilters} />
      ) : (
        <div className="menu-grid">
          {visibleItems.map((item, index) => (
            <Reveal key={item.id} delay={(index % 3) * 100}>
              <MenuCard item={item} />
            </Reveal>
          ))}
        </div>
      )}
    </main>
  );
}
