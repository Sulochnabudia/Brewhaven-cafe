export default function SearchBar({ search, onSearchChange }) {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Search coffee, cake, sandwich..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search menu items"
      />
    </div>
  );
}
