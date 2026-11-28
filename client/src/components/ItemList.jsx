import ItemCard from './ItemCard.jsx';

export default function ItemList({
  items,
  loading,
  busyItemId,
  onEdit,
  onToggleStatus,
  onDelete,
  onResetFilters,
  hasActiveFilters,
}) {
  if (loading) {
    return (
      <div className="state-box" role="status" aria-live="polite">
        <p className="state-box__title">Loading campus reports...</p>
        <p className="state-box__subtitle">Fetching the latest lost and found posts.</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="state-box">
        <p className="state-box__title">
          {hasActiveFilters
            ? 'No matching items found'
            : 'No lost or found items posted yet'}
        </p>
        <p className="state-box__subtitle">
          {hasActiveFilters
            ? 'Try adjusting your search keywords or clearing active filters.'
            : 'Use the form to report the first lost or found item on campus.'}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={onResetFilters}
          >
            Clear all filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="items-grid">
      {items.map((item) => (
        <ItemCard
          key={item._id}
          item={item}
          isBusy={busyItemId === item._id}
          onEdit={onEdit}
          onToggleStatus={onToggleStatus}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
