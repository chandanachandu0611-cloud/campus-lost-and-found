export default function SummaryCards({ stats }) {
  const cards = [
    {
      key: 'total',
      label: 'Total Reports',
      value: stats.total,
      tone: 'neutral',
      hint: 'All active & archived posts',
    },
    {
      key: 'lost',
      label: 'Lost Items',
      value: stats.lost,
      tone: 'lost',
      hint: 'Reported missing on campus',
    },
    {
      key: 'found',
      label: 'Found Items',
      value: stats.found,
      tone: 'found',
      hint: 'Turned in or spotted',
    },
    {
      key: 'claimed',
      label: 'Claimed',
      value: stats.claimed,
      tone: 'claimed',
      hint: 'Successfully returned',
    },
  ];

  return (
    <section className="summary-grid" aria-label="Portal summary counts">
      {cards.map((card) => (
        <article key={card.key} className={`stat-card stat-card--${card.tone}`}>
          <p className="stat-card__label">{card.label}</p>
          <p className="stat-card__value">{card.value}</p>
          <p className="stat-card__hint">{card.hint}</p>
        </article>
      ))}
    </section>
  );
}
