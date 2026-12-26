export default function EmptyState({ onClearFilters }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">🔍</div>
      <h3>No items found</h3>
      <p>Try another word or clear the filters.</p>
      <button type="button" className="clear-filters-btn" onClick={onClearFilters}>
        Clear filters
      </button>
    </div>
  );
}
