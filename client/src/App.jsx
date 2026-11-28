import { useCallback, useEffect, useState } from 'react';
import {
  createItem,
  deleteItem,
  fetchItems,
  fetchItemStats,
  getErrorMessage,
  updateItem,
} from './api/itemsApi.js';
import FilterBar from './components/FilterBar.jsx';
import ItemForm from './components/ItemForm.jsx';
import ItemList from './components/ItemList.jsx';
import SummaryCards from './components/SummaryCards.jsx';

const INITIAL_FILTERS = {
  search: '',
  type: 'All',
  category: 'All',
  status: 'All',
};

const INITIAL_STATS = {
  total: 0,
  lost: 0,
  found: 0,
  claimed: 0,
};

export default function App() {
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState(INITIAL_STATS);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [busyItemId, setBusyItemId] = useState(null);
  const [alert, setAlert] = useState(null);

  const showAlert = useCallback((type, message) => {
    setAlert({ type, message });
  }, []);

  useEffect(() => {
    if (!alert) return;
    const timer = setTimeout(() => setAlert(null), 5000);
    return () => clearTimeout(timer);
  }, [alert]);

  const loadPortalData = useCallback(async (activeFilters) => {
    setLoading(true);
    try {
      const [itemsData, statsData] = await Promise.all([
        fetchItems(activeFilters),
        fetchItemStats(),
      ]);
      setItems(itemsData);
      setStats(statsData);
    } catch (error) {
      showAlert(
        'error',
        getErrorMessage(error, 'Unable to load items. Check that the API server is running.')
      );
    } finally {
      setLoading(false);
    }
  }, [showAlert]);

  useEffect(() => {
    const debounceMs = filters.search ? 250 : 0;
    const timer = setTimeout(() => {
      loadPortalData(filters);
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [filters, loadPortalData]);

  function handleFilterChange(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  function handleResetFilters() {
    setFilters(INITIAL_FILTERS);
  }

  async function handleFormSubmit(payload) {
    setIsSubmitting(true);
    try {
      if (editingItem) {
        await updateItem(editingItem._id, payload);
        showAlert('success', `"${payload.title}" updated successfully.`);
        setEditingItem(null);
      } else {
        await createItem(payload);
        showAlert('success', `"${payload.title}" posted to the portal.`);
      }
      await loadPortalData(filters);
      return true;
    } catch (error) {
      showAlert('error', getErrorMessage(error, 'Failed to save item.'));
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleToggleStatus(item) {
    const nextStatus = item.status === 'Claimed' ? 'Open' : 'Claimed';
    setBusyItemId(item._id);
    try {
      await updateItem(item._id, { status: nextStatus });
      showAlert(
        'success',
        `"${item.title}" marked as ${nextStatus}.`
      );
      if (editingItem?._id === item._id) {
        setEditingItem((prev) => (prev ? { ...prev, status: nextStatus } : null));
      }
      await loadPortalData(filters);
    } catch (error) {
      showAlert('error', getErrorMessage(error, 'Failed to update item status.'));
    } finally {
      setBusyItemId(null);
    }
  }

  async function handleDelete(id) {
    setBusyItemId(id);
    try {
      await deleteItem(id);
      if (editingItem?._id === id) {
        setEditingItem(null);
      }
      showAlert('success', 'Item removed from the portal.');
      await loadPortalData(filters);
    } catch (error) {
      showAlert('error', getErrorMessage(error, 'Failed to delete item.'));
    } finally {
      setBusyItemId(null);
    }
  }

  const hasActiveFilters = Boolean(
    filters.search.trim() ||
      filters.type !== 'All' ||
      filters.category !== 'All' ||
      filters.status !== 'All'
  );

  return (
    <div className="app-shell">
      <header className="portal-header">
        <div className="portal-header__inner">
          <div>
            <p className="portal-header__eyebrow">University Community Board</p>
            <h1>Campus Lost &amp; Found Portal</h1>
          </div>
          <p className="portal-header__lead">
            Report missing belongings, post found items, and reunite students with their gear.
          </p>
        </div>
      </header>

      <main className="portal-main">
        {alert && (
          <div
            className={`alert alert--${alert.type}`}
            role={alert.type === 'error' ? 'alert' : 'status'}
            aria-live="polite"
          >
            <span>{alert.message}</span>
            <button
              type="button"
              className="alert__close"
              onClick={() => setAlert(null)}
              aria-label="Dismiss notification"
            >
              ×
            </button>
          </div>
        )}

        <SummaryCards stats={stats} />

        <div className="portal-grid">
          <aside className="portal-sidebar">
            <ItemForm
              editingItem={editingItem}
              onSubmit={handleFormSubmit}
              onCancelEdit={() => setEditingItem(null)}
              isSubmitting={isSubmitting}
            />
          </aside>

          <section className="portal-listings" aria-label="Item listings">
            <FilterBar
              filters={filters}
              onFilterChange={handleFilterChange}
              onReset={handleResetFilters}
              resultCount={items.length}
            />

            <ItemList
              items={items}
              loading={loading}
              busyItemId={busyItemId}
              onEdit={(item) => setEditingItem(item)}
              onToggleStatus={handleToggleStatus}
              onDelete={handleDelete}
              onResetFilters={handleResetFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </section>
        </div>
      </main>
    </div>
  );
}
