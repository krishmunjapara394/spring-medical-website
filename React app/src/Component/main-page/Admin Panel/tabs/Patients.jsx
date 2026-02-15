import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import StatusBadge from '../components/StatusBadge'
import StatCard from '../components/StatCard'
import '../components/CommonComponents.css'
import './Patients.css'

const Patients = () => {
    const [patients, setPatients] = useState([])
    const [loading, setLoading] = useState(true)
    const [currentPage, setCurrentPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [totalPatients, setTotalPatients] = useState(0)
    const [filters, setFilters] = useState({
        status: '',
        doctor: '',
        search: ''
    })
    const [selectedPatient, setSelectedPatient] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const [modalType, setModalType] = useState('') // 'accept', 'reject', 'delete', 'view'
    const [modalData, setModalData] = useState({})
    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        confirmed: 0,
        rejected: 0,
        completed: 0,
        cancelled: 0
    })

    useEffect(() => {
        fetchPatients()
    }, [currentPage, filters])

    const fetchPatients = async () => {
        try {
            setLoading(true)
            const token = localStorage.getItem('adminToken')
            const params = new URLSearchParams({
                page: currentPage,
                limit: 10,
                ...filters
            })

            const response = await axios.get(
                `${process.env.REACT_APP_ENDPOINT}/admin/patients?${params}`,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            )

            if (response.data.code === 200) {
                const patientsData = response.data.data.patients || []
                setPatients(patientsData)
                setTotalPages(response.data.data.pagination?.totalPages || 1)
                setTotalPatients(response.data.data.pagination?.totalPatients || 0)
                
                // Calculate stats
                const total = response.data.data.pagination?.totalPatients || 0
                const pending = patientsData.filter(p => p.status === 'pending').length
                const confirmed = patientsData.filter(p => p.status === 'confirmed').length
                const rejected = patientsData.filter(p => p.status === 'rejected').length
                const completed = patientsData.filter(p => p.status === 'completed').length
                const cancelled = patientsData.filter(p => p.status === 'cancelled').length
                
                setStats({ total, pending, confirmed, rejected, completed, cancelled })
            }
        } catch (error) {
            toast.error('Failed to fetch patients')
        }
        setLoading(false)
    }

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: value
        }))
        setCurrentPage(1)
    }

    const handleStatusUpdate = async (patientId, status, additionalData = {}) => {
        try {
            const token = localStorage.getItem('adminToken')
            const response = await axios.put(
                `${process.env.REACT_APP_ENDPOINT}/admin/patients/${patientId}/status`,
                {
                    status,
                    ...additionalData
                },
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            )

            if (response.data.code === 200) {
                toast.success(`Patient ${status} successfully`)
                fetchPatients()
                setShowModal(false)
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update patient status')
        }
    }

    const handleDeletePatient = async (patientId) => {
        try {
            const token = localStorage.getItem('adminToken')
            const response = await axios.delete(
                `${process.env.REACT_APP_ENDPOINT}/admin/patients/${patientId}`,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            )

            if (response.data.code === 200) {
                toast.success('Patient deleted successfully')
                fetchPatients()
                setShowModal(false)
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to delete patient')
        }
    }

    const openModal = (type, patient) => {
        setModalType(type)
        setSelectedPatient(patient)
        setModalData({})
        setShowModal(true)
    }

    const closeModal = () => {
        setShowModal(false)
        setSelectedPatient(null)
        setModalData({})
    }

    const handleModalSubmit = () => {
        if (modalType === 'accept') {
            handleStatusUpdate(selectedPatient._id, 'confirmed', modalData)
        } else if (modalType === 'reject') {
            handleStatusUpdate(selectedPatient._id, 'rejected', modalData)
        } else if (modalType === 'delete') {
            handleDeletePatient(selectedPatient._id)
        }
    }


    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString()
    }

    const formatTime = (timeString) => {
        return timeString
    }

    return (
        <div className="patients">
            {/* Statistics Cards */}
            <div className="admin-stats-grid patients-stats-grid mb-4">
                <StatCard
                    title="Total Patients"
                    value={totalPatients}
                    icon={<i className="bi bi-people"></i>}
                    headerColor="#0077B6"
                />
                <StatCard
                    title="Pending"
                    value={stats.pending}
                    icon={<i className="bi bi-clock-history"></i>}
                    headerColor="#FECC53"
                />
                <StatCard
                    title="Confirmed"
                    value={stats.confirmed}
                    icon={<i className="bi bi-check-circle"></i>}
                    headerColor="#28a745"
                />
                <StatCard
                    title="Completed"
                    value={stats.completed}
                    icon={<i className="bi bi-check2-all"></i>}
                    headerColor="#00B4D8"
                />
                <StatCard
                    title="Rejected"
                    value={stats.rejected}
                    icon={<i className="bi bi-x-circle"></i>}
                    headerColor="#dc3545"
                />
                <StatCard
                    title="Cancelled"
                    value={stats.cancelled}
                    icon={<i className="bi bi-x-octagon"></i>}
                    headerColor="#6c757d"
                />
            </div>

            {/* Filters */}
            <div className="filters-section-common patients-filters">
                <div className="filters-header-common">
                    <h5>
                        <i className="bi bi-funnel me-2"></i>
                        Filters & Search
                    </h5>
                </div>
                <div className="filters-row-common">
                    <div className="filter-group-common">
                        <label>
                            <i className="bi bi-tag me-1"></i>
                            Status
                        </label>
                        <div className="filter-input-wrapper">
                            <i className="bi bi-chevron-down filter-dropdown-icon"></i>
                            <select
                                value={filters.status}
                                onChange={(e) => handleFilterChange('status', e.target.value)}
                            >
                                <option value="">All Status</option>
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="cancelled">Cancelled</option>
                                <option value="rejected">Rejected</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>
                    </div>
                    <div className="filter-group-common">
                        <label>
                            <i className="bi bi-person-badge me-1"></i>
                            Doctor
                        </label>
                        <div className="filter-input-wrapper">
                            <i className="bi bi-search filter-search-icon"></i>
                            <input
                                type="text"
                                placeholder="Search by doctor name"
                                value={filters.doctor}
                                onChange={(e) => handleFilterChange('doctor', e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="filter-group-common">
                        <label>
                            <i className="bi bi-search me-1"></i>
                            Search Patients
                        </label>
                        <div className="filter-input-wrapper">
                            <i className="bi bi-search filter-search-icon"></i>
                            <input
                                type="text"
                                placeholder="Search by name, email, phone..."
                                value={filters.search}
                                onChange={(e) => handleFilterChange('search', e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="filter-group-common filter-action-group">
                        <button 
                            className="btn-admin btn-secondary btn-clear-filters"
                            onClick={() => {
                                setFilters({ status: '', doctor: '', search: '' })
                                setCurrentPage(1)
                            }}
                        >
                            <i className="bi bi-x-circle me-1"></i>
                            Clear Filters
                        </button>
                    </div>
                </div>
            </div>

            {/* Patients Table */}
            <div className="admin-card patients-table-card">
                <div className="admin-card-header">
                    <div className="d-flex justify-content-between align-items-center w-100">
                        <h3 className="admin-card-title">
                            <i className="bi bi-people me-2"></i>
                            Patients ({totalPatients})
                        </h3>
                        <span className="patient-page-info">
                            Page {currentPage} of {totalPages}
                        </span>
                    </div>
                </div>

                {loading ? (
                    <div className="loading-spinner">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                ) : patients.length === 0 ? (
                    <div className="empty-state-common">
                        <i className="bi bi-people"></i>
                        <h3>No patients found</h3>
                        <p>No patients match your current filters.</p>
                    </div>
                ) : (
                    <>
                        <div className="table-responsive">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th className="text-start">Patient Name</th>
                                        <th className="text-start">Email</th>
                                        <th className="text-start">Phone</th>
                                        <th className="text-start">Doctor</th>
                                        <th className="text-center">Date</th>
                                        <th className="text-center">Time</th>
                                        <th className="text-center">Status</th>
                                        <th className="text-center">Fee</th>
                                        <th className="text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {patients.map((patient) => (
                                        <tr key={patient._id}>
                                            <td className="text-start">{patient.patientName}</td>
                                            <td className="text-start">{patient.patientEmail}</td>
                                            <td className="text-start">{patient.patientPhone}</td>
                                            <td className="text-start">{patient.doctorName}</td>
                                            <td className="text-center">{formatDate(patient.appointmentDate)}</td>
                                            <td className="text-center">{formatTime(patient.appointmentTime)}</td>
                                            <td className="text-center">
                                                <StatusBadge status={patient.status} />
                                            </td>
                                            <td className="text-center">${patient.consultationFee || 0}</td>
                                            <td className="text-center">
                                                <div className="patient-actions">
                                                    <button
                                                        className="btn-admin btn-primary btn-sm"
                                                        onClick={() => openModal('view', patient)}
                                                        title="View Details"
                                                    >
                                                        <i className="bi bi-eye"></i>
                                                    </button>
                                                    {patient.status === 'pending' && (
                                                        <>
                                                            <button
                                                                className="btn-admin btn-success btn-sm"
                                                                onClick={() => openModal('accept', patient)}
                                                                title="Accept"
                                                            >
                                                                <i className="bi bi-check"></i>
                                                            </button>
                                                            <button
                                                                className="btn-admin btn-danger btn-sm"
                                                                onClick={() => openModal('reject', patient)}
                                                                title="Reject"
                                                            >
                                                                <i className="bi bi-x"></i>
                                                            </button>
                                                        </>
                                                    )}
                                                    <button
                                                        className="btn-admin btn-danger btn-sm"
                                                        onClick={() => openModal('delete', patient)}
                                                        title="Delete"
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="pagination">
                                <button
                                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                    disabled={currentPage === 1}
                                >
                                    <i className="bi bi-chevron-left"></i>
                                </button>
                                
                                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                    const page = i + 1
                                    return (
                                        <button
                                            key={page}
                                            onClick={() => setCurrentPage(page)}
                                            className={currentPage === page ? 'active' : ''}
                                        >
                                            {page}
                                        </button>
                                    )
                                })}
                                
                                <button
                                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                    disabled={currentPage === totalPages}
                                >
                                    <i className="bi bi-chevron-right"></i>
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h4 className="modal-title">
                                {modalType === 'view' && 'Patient Details'}
                                {modalType === 'accept' && 'Accept Appointment'}
                                {modalType === 'reject' && 'Reject Appointment'}
                                {modalType === 'delete' && 'Delete Patient'}
                            </h4>
                            <button className="modal-close" onClick={closeModal}>
                                <i className="bi bi-x"></i>
                            </button>
                        </div>

                        {modalType === 'view' && selectedPatient && (
                            <div className="patient-details-modal">
                                <div className="patient-view-header">
                                    <div className="patient-view-avatar">
                                        <span>{selectedPatient.patientName?.[0]?.toUpperCase() || 'P'}</span>
                                    </div>
                                    <div className="patient-view-info">
                                        <h4>{selectedPatient.patientName}</h4>
                                        <div className="patient-view-status">
                                            <StatusBadge status={selectedPatient.status} />
                                        </div>
                                    </div>
                                </div>

                                <div className="patient-view-content">
                                    <div className="view-section">
                                        <h6 className="section-title">
                                            <i className="bi bi-person me-2"></i>
                                            Patient Information
                                        </h6>
                                        <div className="info-grid">
                                            <div className="info-item">
                                                <span className="info-label">Full Name</span>
                                                <span className="info-value">{selectedPatient.patientName}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="info-label">Email</span>
                                                <span className="info-value">{selectedPatient.patientEmail}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="info-label">Phone</span>
                                                <span className="info-value">{selectedPatient.patientPhone}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="info-label">Gender</span>
                                                <span className="info-value">{selectedPatient.gender || 'N/A'}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="info-label">Insurance</span>
                                                <span className="info-value">{selectedPatient.insurance || 'N/A'}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="view-section">
                                        <h6 className="section-title">
                                            <i className="bi bi-calendar-check me-2"></i>
                                            Appointment Details
                                        </h6>
                                        <div className="info-grid">
                                            <div className="info-item">
                                                <span className="info-label">Doctor</span>
                                                <span className="info-value">{selectedPatient.doctorName}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="info-label">Appointment Date</span>
                                                <span className="info-value">{formatDate(selectedPatient.appointmentDate)}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="info-label">Appointment Time</span>
                                                <span className="info-value">{formatTime(selectedPatient.appointmentTime)}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="info-label">Consultation Fee</span>
                                                <span className="info-value">${selectedPatient.consultationFee || 0}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {selectedPatient.reason && (
                                        <div className="view-section">
                                            <h6 className="section-title">
                                                <i className="bi bi-file-text me-2"></i>
                                                Reason for Appointment
                                            </h6>
                                            <div className="reason-content">
                                                <p>{selectedPatient.reason}</p>
                                            </div>
                                        </div>
                                    )}

                                    {selectedPatient.adminNotes && (
                                        <div className="view-section">
                                            <h6 className="section-title">
                                                <i className="bi bi-sticky me-2"></i>
                                                Admin Notes
                                            </h6>
                                            <div className="notes-content">
                                                <p>{selectedPatient.adminNotes}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {modalType === 'accept' && (
                            <div className="patient-form-modal">
                                <div className="form-group">
                                    <label className="form-label">
                                        <i className="bi bi-currency-dollar me-1"></i>
                                        Consultation Fee
                                    </label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        placeholder="Enter consultation fee"
                                        value={modalData.consultationFee || ''}
                                        onChange={(e) => setModalData(prev => ({
                                            ...prev,
                                            consultationFee: e.target.value
                                        }))}
                                        min="0"
                                    />
                                    <small className="form-text text-muted">
                                        <i className="bi bi-info-circle me-1"></i>
                                        Enter the consultation fee in USD
                                    </small>
                                </div>
                            </div>
                        )}

                        {modalType === 'reject' && (
                            <div className="patient-form-modal">
                                <div className="form-group">
                                    <label className="form-label">
                                        <i className="bi bi-exclamation-triangle me-1"></i>
                                        Rejection Reason
                                    </label>
                                    <textarea
                                        className="form-control"
                                        rows="4"
                                        placeholder="Enter reason for rejection (optional but recommended)"
                                        value={modalData.rejectionReason || ''}
                                        onChange={(e) => setModalData(prev => ({
                                            ...prev,
                                            rejectionReason: e.target.value
                                        }))}
                                    />
                                    <small className="form-text text-muted">
                                        <i className="bi bi-info-circle me-1"></i>
                                        Please provide a clear reason for rejection to help the patient understand.
                                    </small>
                                </div>
                            </div>
                        )}

                        {modalType === 'delete' && (
                            <div className="alert alert-danger">
                                <i className="bi bi-exclamation-triangle"></i>
                                Are you sure you want to delete this patient? This action cannot be undone.
                            </div>
                        )}

                        <div className="modal-footer">
                            <button className="btn-admin btn-secondary" onClick={closeModal}>
                                Cancel
                            </button>
                            {(modalType === 'accept' || modalType === 'reject' || modalType === 'delete') && (
                                <button 
                                    className={`btn-admin ${
                                        modalType === 'accept' ? 'btn-success' : 
                                        modalType === 'reject' ? 'btn-danger' : 'btn-danger'
                                    }`}
                                    onClick={handleModalSubmit}
                                >
                                    {modalType === 'accept' && 'Accept'}
                                    {modalType === 'reject' && 'Reject'}
                                    {modalType === 'delete' && 'Delete'}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Patients


