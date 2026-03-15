import ApplicationCard from './ApplicationCard'

function ApplicationsList({
  applications,
  filteredApplications,
  statusLabels,
  formatDate,
  handleEdit,
  handleDelete,
  deletingId,
}) {
  if (applications.length === 0) {
    return (
      <div className="empty-state">
        <h3>No applications yet</h3>
        <p>Your saved records will appear here after you add them</p>
      </div>
    )
  }

  if (filteredApplications.length === 0) {
    return (
      <div className="empty-state">
        <h3>No matches found</h3>
        <p>Try changing the search query or selected status filter</p>
      </div>
    )
  }

  return (
    <div className="applications-list">
      {filteredApplications.map((application) => {
        return (
          <ApplicationCard
            key={application.id}
            application={application}
            statusLabels={statusLabels}
            formatDate={formatDate}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
            deletingId={deletingId}
          />
        )
      })}
    </div>
  )
}

export default ApplicationsList