function ApplicationsPanelHeader({
  applicationsLength,
  onClearAll,
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  sortOption,
  onSortChange,
  onClearFilters,
  foundCount,
  isClearFiltersDisabled,
  isClearAllDisabled,
  onExportJson,
  onExportCsv,
}) {
  return (
    <>
      <div className="panel-header panel-header-row">
        <div>
          <h2>Applications List</h2>
          <p>All saved applications will appear here</p>
          <span className="results-count">
            {foundCount} {foundCount === 1 ? 'application' : 'applications'} found
          </span>
        </div>

        {applicationsLength > 0 && (
          <button
            type="button"
            className="clear-button"
            onClick={onClearAll}
            disabled={isClearAllDisabled}
          >
            Clear All
          </button>
        )}
      </div>

      <div className="list-toolbar">
        <input
          type="text"
          className="search-input"
          placeholder="Search by company or position"
          value={searchTerm}
          onChange={onSearchChange}
        />

        <select
          className="filter-select"
          value={statusFilter}
          onChange={onStatusFilterChange}
        >
          <option value="all">All statuses</option>
          <option value="applied">Applied</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer</option>
          <option value="rejected">Rejected</option>
        </select>
        <select
        className="filter-select"
        value={sortOption}
        onChange={onSortChange}
      >
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
        <option value="company-asc">Company A-Z</option>
        <option value="company-desc">Company Z-A</option>
      </select>
      <button
        type="button"
        className="secondary-button toolbar-button"
        onClick={onClearFilters}
        disabled={isClearFiltersDisabled}
      >
        Clear Filters
      </button>
      <button
      type="button"
      className="secondary-button toolbar-button"
      onClick={onExportJson}
      disabled={applicationsLength === 0}
    >
      Export JSON
    </button>
    <button
    type="button"
    className="secondary-button toolbar-button"
    onClick={onExportCsv}
    disabled={applicationsLength === 0}
  >
    Export CSV
  </button>
      </div>
    </>
  )
}

export default ApplicationsPanelHeader