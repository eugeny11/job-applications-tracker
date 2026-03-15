function StatsGrid({
  totalApplications,
  interviewCount,
  offerCount,
  rejectedCount,
}) {
  return (
    <section className="stats-grid">
      <article className="stat-card stat-card-total">
        <p className="stat-label">Total</p>
        <h3 className="stat-value">{totalApplications}</h3>
      </article>

      <article className="stat-card stat-card-interview">
        <p className="stat-label">Interview</p>
        <h3 className="stat-value">{interviewCount}</h3>
      </article>

      <article className="stat-card stat-card-offer">
        <p className="stat-label">Offers</p>
        <h3 className="stat-value">{offerCount}</h3>
      </article>

      <article className="stat-card stat-card-rejected">
        <p className="stat-label">Rejected</p>
        <h3 className="stat-value">{rejectedCount}</h3>
      </article>
    </section>
  )
}

export default StatsGrid