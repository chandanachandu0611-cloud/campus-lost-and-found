import { useState } from 'react';

function formatDate(dateString) {
  if (!dateString) return '';
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(dateString));
}

export default function ItemCard({
  item,
  onEdit,
  onToggleStatus,
  onDelete,
  isBusy,
}) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const isClaimed = item.status === 'Claimed';
  const showPhoto = Boolean(item.image) && !imageFailed;

  return (
    <article className={`item-card ${isClaimed ? 'item-card--claimed' : ''}`}>
      {showPhoto && (
        <img
          src={item.image}
          alt={item.title}
          className="item-card__image"
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      )}

      <header className="item-card__header">
        <div className="item-card__badges">
          <span className={`badge badge--${item.type.toLowerCase()}`}>
            {item.type}
          </span>
          <span className={`badge badge--${item.status.toLowerCase()}`}>
            {item.status}
          </span>
          <span className="badge badge--category">{item.category}</span>
          {!showPhoto && (
            <span className="badge badge--no-photo">No photo</span>
          )}
        </div>

        <h3 className="item-card__title">{item.title}</h3>
      </header>

      <div className="item-card__content">
        <p className="item-card__description">{item.description}</p>

        <dl className="item-card__meta">
          <div>
            <dt>Location</dt>
            <dd>{item.location}</dd>
          </div>
          <div>
            <dt>Contact</dt>
            <dd>{item.contactInfo}</dd>
          </div>
          <div>
            <dt>Reported</dt>
            <dd>{formatDate(item.createdAt)}</dd>
          </div>
        </dl>
      </div>

      <footer className="item-card__footer">
        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={() => onEdit(item)}
          disabled={isBusy}
        >
          Edit
        </button>

        <button
          type="button"
          className={`btn btn--sm ${
            isClaimed ? 'btn--outline-accent' : 'btn--success'
          }`}
          onClick={() => onToggleStatus(item)}
          disabled={isBusy}
        >
          {isClaimed ? 'Reopen' : 'Mark Claimed'}
        </button>

        {confirmingDelete ? (
          <div className="confirm-delete">
            <button
              type="button"
              className="btn btn--danger btn--sm"
              onClick={() => onDelete(item._id)}
              disabled={isBusy}
            >
              Confirm
            </button>
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => setConfirmingDelete(false)}
              disabled={isBusy}
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="btn btn--danger-outline btn--sm"
            onClick={() => setConfirmingDelete(true)}
            disabled={isBusy}
          >
            Delete
          </button>
        )}
      </footer>
    </article>
  );
}
