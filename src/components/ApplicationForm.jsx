function ApplicationForm({
  formData,
  handleChange,
  handleSubmit,
  editingId,
  handleCancelEdit,
  errors
}) {
  return (
    <section className="panel form-panel">
      <div className="panel-header">
        <h2>{editingId ? 'Edit Application' : 'Add New Application'}</h2>
        <p>
          {editingId
            ? 'Update the selected application record'
            : 'Create a new record for your job search'}
        </p>
      </div>

      <div className="panel-body">
        <form className="application-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="company">Company</label>
            <input
              type="text"
              id="company"
              name="company"
              placeholder="For example, Avatria"
              value={formData.company}
              onChange={handleChange}
              className={errors.company ? 'input-error' : ''}
            />
            {errors.company && <p className="error-message">{errors.company}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="position">Position</label>
            <input
              type="text"
              id="position"
              name="position"
              placeholder="Frontend Developer"
              value={formData.position}
              onChange={handleChange}
              className={errors.position ? 'input-error' : ''}
            />
            {errors.position && <p className="error-message">{errors.position}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className={errors.status ? 'input-error' : ''}
              required
            >
              <option value="" disabled>
                Select status
              </option>
              <option value="applied">Applied</option>
              <option value="interview">Interview</option>
              <option value="offer">Offer</option>
              <option value="rejected">Rejected</option>
            </select>
            {errors.status && <p className="error-message">{errors.status}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="date">Application Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className={errors.date ? 'input-error' : ''}
            />
            {errors.date && <p className="error-message">{errors.date}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              name="notes"
              rows="4"
              placeholder="Add short notes about this application"
              value={formData.notes}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="form-group">
            <label htmlFor="employmentType">Employment Type</label>
            <select
              id="employmentType"
              name="employmentType"
              value={formData.employmentType}
              onChange={handleChange}
            >
              <option value="">Select employment type</option>
              <option value="remote">Remote</option>
              <option value="hybrid">Hybrid</option>
              <option value="on-site">On-site</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="location">Location</label>
            <input
              type="text"
              id="location"
              name="location"
              placeholder="Serbia, Poland, EU..."
              value={formData.location}
              onChange={handleChange}
            />
          </div>
  

          <button type="submit" className="primary-button">
            {editingId ? 'Save Changes' : 'Add Application'}
          </button>

          {editingId && (
            <button
              type="button"
              className="secondary-button"
              onClick={handleCancelEdit}
            >
              Cancel
            </button>
          )}
        </form>
      </div>
    </section>
  )
}

export default ApplicationForm