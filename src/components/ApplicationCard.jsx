function ApplicationCard({
  application,
  statusLabels,
  formatDate,
  handleEdit,
  handleDelete,
  deletingId,
}) {

  const employmentTypeLabels = {
  remote: 'Remote',
  hybrid: 'Hybrid',
  'on-site': 'On-site',
}

  return (
   <article
    className={`application-card ${
        deletingId === application.id ? 'application-card-removing' : ''
    }`}
    >
      <div className="application-card-top">
        <div>
          <h3>{application.position}</h3>
          <p className="company-name">{application.company}</p>
        </div>

        <div className="card-actions">
          <span className={`status-badge status-${application.status}`}>
            {statusLabels[application.status]}
          </span>

          <button
            type="button"
            className="edit-button"
            onClick={() => handleEdit(application)}
          >
            Edit
          </button>

          <button
            type="button"
            className="delete-button"
            onClick={() => handleDelete(application)}
          >
            Delete
          </button>
        </div>
      </div>

      <div className="application-card-meta">
        <p>
          <strong>Date:</strong> {formatDate(application.date)}
        </p>

        {application.employmentType && (
          <p>
            <strong>Employment:</strong>{' '}
            {employmentTypeLabels[application.employmentType] || application.employmentType}
          </p>
        )}

         {application.location && (
            <p>
              <strong>Location:</strong> {application.location}
            </p>
          )}


        {application.notes && (
          <p>
            <strong>Notes:</strong> {application.notes}
          </p>
        )}
      </div>
    </article>
  )
}

export default ApplicationCard