import {
  ITEM_CATEGORIES,
  ITEM_STATUSES,
  ITEM_TYPES,
} from '../constants/itemOptions.js';

export default function FilterBar({ filters, onFilterChange, onReset, resultCount }) {
  const hasActiveFilters = Boolean(
    filters.search.trim() ||
      filters.type !== 'All' ||
      filters.category !== 'All' ||
      filters.status !== 'All'
  );

  return (
    <search className="filter-panel" aria-label="Search and filter items">
      <div className="filter-panel__top">
        <div className="filter-field filter-field--search">
          <label htmlFor="filter-search">Search items</label>
          <input
            id="filter-search"
            name="search"
            type="search"
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            placeholder="Search by title, description, or location..."
            autoComplete="off"
            spellCheck="false"
          />
        </div>

        <div className="filter-field">
          <label htmlFor="filter-type">Type</label>
          <select
            id="filter-type"
            name="type"
            value={filters.type}
            onChange={(e) => onFilterChange('type', e.target.value)}
          >
            <option value="All">All Types</option>
            {ITEM_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="filter-category">Category</label>
          <select
            id="filter-category"
            name="category"
            value={filters.category}
            onChange={(e) => onFilterChange('category', e.target.value)}
          >
            <option value="All">All Categories</option>
            {ITEM_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="filter-status">Status</label>
          <select
            id="filter-status"
            name="status"
            value={filters.status}
            onChange={(e) => onFilterChange('status', e.target.value)}
          >
            <option value="All">All Statuses</option>
            {ITEM_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="filter-panel__meta">
        <p className="results-count" role="status">
          Showing <strong>{resultCount}</strong>{' '}
          {resultCount === 1 ? 'item' : 'items'}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={onReset}
          >
            Reset filters
          </button>
        )}
      </div>
    </search>
  );
}
