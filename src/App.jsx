import { useState, useRef, useEffect } from "react"
import StatsGrid from "./components/StatsGrid"
import ApplicationsList from "./components/ApplicationList"
import ApplicationForm from "./components/ApplicationForm"
import DashboardHero from "./components/DashboardHero"
import ApplicationsPanelHeader from "./components/ApplicationsPanelHeader"
import formatDate from './utils/formatDate'
import statusLabels from './constants/statusLabels'
import useLocalStorage from './hooks/useLocalStorage'
import ConfirmModal from "./components/ConfirmModal"

function App() {

 const [applications, setApplications] = useLocalStorage('jobApplications', [])

  const [editingId, setEditingId] = useState(null)

 const [formData, setFormData] = useState({
  company: '',
  position: '',
  status: '',
  date: '',
  notes: '',
  employmentType: '',
  location: '',
})

  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
  const { name, value } = event.target

  setFormData((prevFormData) => {
    return {
      ...prevFormData,
      [name]: value,
    }
  })

  setErrors((prevErrors) => {
    if (!prevErrors[name]) {
      return prevErrors
    }

    const updatedErrors = { ...prevErrors }
    delete updatedErrors[name]
    return updatedErrors
  })
}

  const validateForm = () => {
  const newErrors = {}

  if (!formData.company.trim()) {
    newErrors.company = 'Company is required'
  }

  if (!formData.position.trim()) {
    newErrors.position = 'Position is required'
  }

  if (!formData.status) {
    newErrors.status = 'Please select a status'
  }

  if (!formData.date) {
    newErrors.date = 'Application date is required'
  }

  return newErrors
}

const [toast, setToast] = useState({
  message: '',
  type: '',
  isVisible: false,
})

const toastTimeoutRef = useRef(null)

const showToast = (message, type = 'success') => {
  if (toastTimeoutRef.current) {
    clearTimeout(toastTimeoutRef.current)
  }

  setToast({
    message,
    type,
    isVisible: true,
  })

  toastTimeoutRef.current = setTimeout(() => {
    setToast({
      message: '',
      type: '',
      isVisible: false,
    })
    toastTimeoutRef.current = null
  }, 2500)
}

useEffect(() => {
  return () => {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current)
    }
  }
}, [])
  

const handleSubmit = (event) => {
  event.preventDefault()

const validationErrors = validateForm()

if (Object.keys(validationErrors).length > 0) {
  setErrors(validationErrors)
  return
}

setErrors({})

  if (editingId) {
    setApplications((prevApplications) => {
      return prevApplications.map((application) => {
        if (application.id === editingId) {
          return {
            ...application,
            company: formData.company.trim(),
            position: formData.position.trim(),
            status: formData.status,
            date: formData.date,
            notes: (formData.notes || '').trim(),
            employmentType: formData.employmentType || '',
            location: formData.location.trim(),
          }
        }

        return application
      })
    })
    showToast('Changes saved')
    setEditingId(null)
  } else {
    const newApplication = {
      id: crypto.randomUUID(),
      company: formData.company.trim(),
      position: formData.position.trim(),
      status: formData.status,
      date: formData.date,
      notes: (formData.notes || '').trim(),
      employmentType: formData.employmentType || '',
      location: formData.location.trim(),
    }

    setApplications((prevApplications) => {
      return [newApplication, ...prevApplications]
    })

     showToast('Application added')
  }

  setFormData({
    company: '',
    position: '',
    status: '',
    date: '',
    notes: '',
    employmentType: '',
    location:''
  })
}

  const handleEdit = (application) => {
    setEditingId(application.id)

    setFormData({
    company: application.company || '',
    position: application.position || '',
    status: application.status || '',
    date: application.date || '',
    notes: application.notes || '',
    employmentType: application.employmentType || '',
    location: application.location || '',
  })
  }

  const handleCancelEdit = () => {

  setEditingId(null)
  setErrors({})

  setFormData({
    company: '',
    position: '',
    status: '',
    date: '',
    notes: '',
    employmentType: '',
    location:''
  })
}

const [deleteTarget, setDeleteTarget] = useState(null)
const [deletingId, setDeletingId] = useState(null)

const handleDeleteRequest = (application) => {
  setDeleteTarget(application)
}

const handleConfirmDelete = () => {
  if (!deleteTarget) {
    return
  }

  const idToDelete = deleteTarget.id

  setDeleteTarget(null)
  setDeletingId(idToDelete)

  setTimeout(() => {
    setApplications((prevApplications) => {
      return prevApplications.filter(
        (application) => application.id !== idToDelete
      )
    })

    setDeletingId(null)
    showToast('Application deleted', 'error')
  }, 220)
}

const handleCancelDelete = () => {
  setDeleteTarget(null)
}

const handleClearFilters = () => {

  if (!isFiltersChanged) {
    return
  }

  setSearchTerm('')
  setStatusFilter('all')
  setSortOption('newest')
  showToast('Filters cleared')
}

const handleClearAll = () => {

  if (isApplicationsEmpty) {
    return
  }

  if (!window.confirm('Delete all saved applications?')) {
    return
  }

  setApplications([])
  setEditingId(null)
  setErrors({})

  setFormData({
    company: '',
    position: '',
    status: '',
    date: '',
    notes: '',
    employmentType: '',
    location: '',
  })

  showToast('All applications cleared', 'error')
}

const [searchTerm, setSearchTerm] = useState('')

const [statusFilter, setStatusFilter] = useState('all')

const [sortOption, setSortOption] = useState('newest')

const isFiltersChanged =
  searchTerm.trim() !== '' ||
  statusFilter !== 'all' ||
  sortOption !== 'newest'

const isApplicationsEmpty = applications.length === 0

const filteredApplications = applications.filter((application) => {
  const searchValue = searchTerm.toLowerCase();
  const matchesSearch = application.company.toLowerCase().includes(searchValue) ||
  application.position.toLowerCase().includes(searchValue)

  const matchesStatus = statusFilter === "all" || application.status === statusFilter

  return matchesSearch && matchesStatus
})

const sortedApplications = [...filteredApplications].sort((a, b) => {
  if (sortOption === 'newest') {
    return new Date(b.date) - new Date(a.date)
  }

  if (sortOption === 'oldest') {
    return new Date(a.date) - new Date(b.date)
  }

  if (sortOption === 'company-asc') {
    return a.company.localeCompare(b.company)
  }

  if (sortOption === 'company-desc') {
    return b.company.localeCompare(a.company)
  }

  return 0
})

const totalApplications = applications.length

const interviewCount = applications.filter(
  (application) => application.status === 'interview'
).length

const offerCount = applications.filter(
  (application) => application.status === 'offer'
).length

const rejectedCount = applications.filter(
  (application) => application.status === 'rejected'
).length

const sortLabels = {
  newest: 'Newest first',
  oldest: 'Oldest first',
  'company-asc': 'Company A–Z',
  'company-desc': 'Company Z–A',
}

const activeFilters = []

if (statusFilter !== 'all') {
  activeFilters.push(`Status: ${statusLabels[statusFilter]}`)
}

if (searchTerm.trim()) {
  activeFilters.push(`Search: "${searchTerm.trim()}"`)
}

if (sortOption !== 'newest') {
  activeFilters.push(`Sort: ${sortLabels[sortOption]}`)
}

const hasActiveFilters = activeFilters.length > 0

const downloadFile = (content, fileName, contentType) => {
  const blob = new Blob([content], { type: contentType })
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  URL.revokeObjectURL(url)
}

const handleExportJson = () => {
  if (applications.length === 0) {
    showToast('Nothing to export', 'error')
    return
  }

  const jsonData = JSON.stringify(applications, null, 2)
  downloadFile(jsonData, 'job-applications.json', 'application/json')
  showToast('JSON exported')
}

const handleExportCsv = () => {
  if (applications.length === 0) {
    showToast('Nothing to export', 'error')
    return
  }

  const headers = [
    'Company',
    'Position',
    'Status',
    'Date',
    'Employment Type',
    'Location',
    'Notes',
  ]

  const escapeCsvValue = (value) => {
    const stringValue = String(value ?? '')
    return `"${stringValue.replace(/"/g, '""')}"`
  }

  const employmentTypeLabels = {
    remote: 'Remote',
    hybrid: 'Hybrid',
    'on-site': 'On-site',
  }

  const rows = applications.map((application) => {
    return [
      escapeCsvValue(application.company),
      escapeCsvValue(application.position),
      escapeCsvValue(application.status),
      escapeCsvValue(application.date),
      escapeCsvValue(
        employmentTypeLabels[application.employmentType] || application.employmentType
      ),
      escapeCsvValue(application.location),
      escapeCsvValue(application.notes),
    ].join(',')
  })

  const csvContent = [headers.join(','), ...rows].join('\n')

  downloadFile(csvContent, 'job-applications.csv', 'text/csv;charset=utf-8;')
  showToast('CSV exported')
}

  return (
    <div className="app-shell">
      {toast.isVisible && (
        <div className={`toast toast-${toast.type}`}>
          {toast.message}
        </div>
      )}
      <div className="container">
        <DashboardHero />

        <StatsGrid
          totalApplications={totalApplications}
          interviewCount={interviewCount}
          offerCount={offerCount}
          rejectedCount={rejectedCount}
        />

        <main className="dashboard">
          <ApplicationForm
            formData={formData}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            editingId={editingId}
            handleCancelEdit={handleCancelEdit}
            errors={errors}
          />

          <section className="panel list-panel">
            <ApplicationsPanelHeader
              applicationsLength={applications.length}
              onClearAll={handleClearAll}
              searchTerm={searchTerm}
              onSearchChange={(event) => setSearchTerm(event.target.value)}
              statusFilter={statusFilter}
              onStatusFilterChange={(event) => setStatusFilter(event.target.value)}
              sortOption={sortOption}
              onSortChange={(event) => setSortOption(event.target.value)}
              onClearFilters={handleClearFilters}
              foundCount={sortedApplications.length}
              isClearFiltersDisabled={!isFiltersChanged}
              isClearAllDisabled={isApplicationsEmpty}
              onExportJson={handleExportJson}
              onExportCsv={handleExportCsv}
            />

            <div className="panel-body">
            {hasActiveFilters && (
              <div className="active-filters-summary">
                <span className="active-filters-label">Showing:</span>{' '}
                {activeFilters.join(' + ')}
              </div>
            )}
          <ApplicationsList
            applications={applications}
            filteredApplications={sortedApplications}
            statusLabels={statusLabels}
            formatDate={formatDate}
            handleEdit={handleEdit}
            handleDelete={handleDeleteRequest}
            deletingId={deletingId}
          />
          </div>
          </section>
        </main>
      </div>
      {deleteTarget && (
        <ConfirmModal
          title="Delete application?"
          message={`Are you sure you want to delete "${deleteTarget.position}" at "${deleteTarget.company}"?`}
          confirmText="Delete"
          cancelText="Cancel"
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      )}
    </div>
  )
}

export default App