import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { 
    FaUserMd, FaUserCheck, FaStethoscope, FaHospital, 
    FaDownload, FaUserPlus, FaFilter, FaTimes, FaCircle,
    FaEye, FaEdit, FaTrash, FaPlay, FaPause
} from 'react-icons/fa'
import './Doctors.css'
import SlideDialog from '../components/SlideDialog'

const Doctors = () => {
    const [doctors, setDoctors] = useState([])
    const [loading, setLoading] = useState(true)
    const [currentPage, setCurrentPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const [totalDoctors, setTotalDoctors] = useState(0)
    const [filters, setFilters] = useState({
        specialization: '',
        department: '',
        isActive: ''
    })
    const [selectedDoctor, setSelectedDoctor] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const [modalType, setModalType] = useState('') // 'view', 'edit', 'add'
    const [modalData, setModalData] = useState({})

    useEffect(() => {
        fetchDoctors()
    }, [currentPage, filters])

    const fetchDoctors = async () => {
        try {
            setLoading(true)
            const token = localStorage.getItem('adminToken')
            
            if (!token) {
                toast.error('Please login to access doctors')
                return
            }

            // Build params object, only including filters with values
            const paramsObj = {
                page: currentPage,
                limit: 10
            }

            // Only add filters if they have values
            if (filters.specialization) {
                paramsObj.specialization = filters.specialization
            }
            if (filters.department) {
                paramsObj.department = filters.department
            }
            // Only add isActive filter if it has a value (not empty string)
            // Empty string means "All Status" - show both active and inactive
            if (filters.isActive !== '') {
                paramsObj.isActive = filters.isActive
            }

            const params = new URLSearchParams(paramsObj)

            console.log('Fetching doctors from:', `${process.env.REACT_APP_ENDPOINT}/admin/doctors?${params}`)

            const response = await axios.get(
                `${process.env.REACT_APP_ENDPOINT}/admin/doctors?${params}`,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            )

            console.log('Doctors response:', response.data)

            if (response.data.code === 200) {
                setDoctors(response.data.data.doctors || [])
                setTotalPages(response.data.data.pagination?.totalPages || 1)
                setTotalDoctors(response.data.data.pagination?.totalDoctors || 0)
            } else {
                toast.error(response.data.message || 'Failed to fetch doctors')
            }
        } catch (error) {
            console.error('Error fetching doctors:', error)
            if (error.response?.status === 401) {
                toast.error('Session expired. Please login again.')
                localStorage.removeItem('adminToken')
                window.location.href = '/admin-login'
            } else {
                toast.error(error.response?.data?.message || 'Failed to fetch doctors')
            }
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

    const openModal = (type, doctor = null) => {
        setModalType(type)
        setSelectedDoctor(doctor)
        if (type === 'add') {
            setModalData({
                name: '',
                email: '',
                phone: '',
                specialization: '',
                department: '',
                experience: '',
                qualification: '',
                consultationFee: '',
                bio: '',
                isActive: true
            })
        } else if (type === 'edit' && doctor) {
            setModalData({
                name: doctor.name,
                email: doctor.email,
                phone: doctor.phone,
                specialization: doctor.specialization,
                department: doctor.department,
                experience: doctor.experience,
                qualification: doctor.qualification,
                consultationFee: doctor.consultationFee,
                bio: doctor.bio,
                isActive: doctor.isActive
            })
        }
        setShowModal(true)
    }

    const closeModal = () => {
        setShowModal(false)
        setSelectedDoctor(null)
        setModalData({})
    }

    const handleModalSubmit = async () => {
        try {
            const token = localStorage.getItem('adminToken')
            
            if (modalType === 'add') {
                const response = await axios.post(
                    `${process.env.REACT_APP_ENDPOINT}/admin/doctors`,
                    modalData,
                    {
                        headers: {
                            'Authorization': `Bearer ${token}`
                        }
                    }
                )
                
                if (response.data.code === 201) {
                    toast.success('Doctor added successfully')
                    fetchDoctors()
                    closeModal()
                }
            } else if (modalType === 'edit') {
                const response = await axios.put(
                    `${process.env.REACT_APP_ENDPOINT}/admin/doctors/${selectedDoctor._id}`,
                    modalData,
                    {
                        headers: {
                            'Authorization': `Bearer ${token}`
                        }
                    }
                )
                
                if (response.data.code === 200) {
                    toast.success('Doctor updated successfully')
                    fetchDoctors()
                    closeModal()
                }
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to save doctor')
        }
    }

    const handleDeleteDoctor = async (doctorId) => {
        if (window.confirm('Are you sure you want to delete this doctor?')) {
            try {
                const token = localStorage.getItem('adminToken')
                const response = await axios.delete(
                    `${process.env.REACT_APP_ENDPOINT}/admin/doctors/${doctorId}`,
                    {
                        headers: {
                            'Authorization': `Bearer ${token}`
                        }
                    }
                )

                if (response.data.code === 200) {
                    toast.success('Doctor deleted successfully')
                    fetchDoctors()
                }
            } catch (error) {
                toast.error(error.response?.data?.message || 'Failed to delete doctor')
            }
        }
    }

    const toggleDoctorStatus = async (doctorId, currentStatus) => {
        try {
            const token = localStorage.getItem('adminToken')
            const response = await axios.put(
                `${process.env.REACT_APP_ENDPOINT}/admin/doctors/${doctorId}/status`,
                { isActive: !currentStatus },
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            )

            if (response.data.code === 200) {
                toast.success(`Doctor ${!currentStatus ? 'activated' : 'deactivated'} successfully`)
                fetchDoctors()
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update doctor status')
        }
    }

    const getSpecializations = () => {
        const specializations = [...new Set(doctors.map(doctor => doctor.specialization))]
        return specializations
    }

    const getDepartments = () => {
        const departments = [...new Set(doctors.map(doctor => doctor.department))]
        return departments
    }

    const populateDoctors = async () => {
        try {
            const token = localStorage.getItem('adminToken')
            const response = await axios.post(
                `${process.env.REACT_APP_ENDPOINT}/admin/populate-doctors`,
                {},
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            )

            if (response.data.code === 201) {
                toast.success(`Successfully populated ${response.data.data.length} doctors`)
                fetchDoctors() // Refresh the doctors list
            } else {
                toast.error(response.data.message || 'Failed to populate doctors')
            }
        } catch (error) {
            console.error('Error populating doctors:', error)
            if (error.response?.status === 401) {
                toast.error('Session expired. Please login again.')
                localStorage.removeItem('adminToken')
                window.location.href = '/admin-login'
            } else {
                toast.error(error.response?.data?.message || 'Failed to populate doctors')
            }
        }
    }

    return (
        <div className="doctors">
            {/* Stats Overview */}
            <div className="stats-overview">
                <div className="stat-card primary">
                    <div className="stat-icon">
                        <FaUserMd />
                    </div>
                    <div className="stat-content">
                        <h4>{totalDoctors}</h4>
                        <p>Total Doctors</p>
                    </div>
                </div>
                <div className="stat-card success">
                    <div className="stat-icon">
                        <FaUserCheck />
                    </div>
                    <div className="stat-content">
                        <h4>{doctors.filter(d => d.isActive).length}</h4>
                        <p>Active Doctors</p>
                    </div>
                </div>
                <div className="stat-card warning">
                    <div className="stat-icon">
                        <FaStethoscope />
                    </div>
                    <div className="stat-content">
                        <h4>{getSpecializations().length}</h4>
                        <p>Specializations</p>
                    </div>
                </div>
                <div className="stat-card info">
                    <div className="stat-icon">
                        <FaHospital />
                    </div>
                    <div className="stat-content">
                        <h4>{getDepartments().length}</h4>
                        <p>Departments</p>
                    </div>
                </div>
            </div>

            {/* Header Actions */}
            <div className="section-header doctors-header">
                <div className="header-content">
                    <h2>
                        <i className="bi bi-person-badge me-2"></i>
                        Doctors Management
                    </h2>
                    <p className="text-muted">Manage and monitor all doctors in the system</p>
                </div>
                <div className="header-actions">
                    <button 
                        className="btn-admin btn-outline"
                        onClick={populateDoctors}
                        title="Populate sample doctors"
                    >
                        <FaDownload className="icon" />
                        <span>Populate</span>
                    </button>
                    <button 
                        className="btn-admin btn-primary"
                        onClick={() => openModal('add')}
                    >
                        <FaUserPlus className="icon" />
                        <span>Add Doctor</span>
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="filters-section doctors-filters">
                <div className="filters-header">
                    <h3>
                        <i className="bi bi-funnel me-2"></i>
                        Filter Doctors
                    </h3>
                    {Object.values(filters).some(filter => filter !== '') && (
                        <button 
                            className="btn-admin btn-text btn-clear-filters"
                            onClick={() => {
                                setFilters({ specialization: '', department: '', isActive: '' })
                                setCurrentPage(1)
                            }}
                        >
                            <FaTimes className="icon" />
                            Clear Filters
                        </button>
                    )}
                </div>
                <div className="filters-grid">
                    <div className="filter-group">
                        <label>
                            <FaStethoscope className="icon" />
                            Specialization
                        </label>
                        <select
                            className="select-control"
                            value={filters.specialization}
                            onChange={(e) => handleFilterChange('specialization', e.target.value)}
                        >
                            <option value="">All Specializations</option>
                            {getSpecializations().map(spec => (
                                <option key={spec} value={spec}>{spec}</option>
                            ))}
                        </select>
                    </div>
                    <div className="filter-group">
                        <label>
                            <FaHospital className="icon" />
                            Department
                        </label>
                        <select
                            className="select-control"
                            value={filters.department}
                            onChange={(e) => handleFilterChange('department', e.target.value)}
                        >
                            <option value="">All Departments</option>
                            {getDepartments().map(dept => (
                                <option key={dept} value={dept}>{dept}</option>
                            ))}
                        </select>
                    </div>
                    <div className="filter-group">
                        <label>
                            <i className="bi bi-toggle-on me-1"></i>
                            Status
                        </label>
                        <div className="filter-input-wrapper">
                            <i className="bi bi-chevron-down filter-dropdown-icon"></i>
                            <select
                                className="select-control"
                                value={filters.isActive}
                                onChange={(e) => handleFilterChange('isActive', e.target.value)}
                            >
                                <option value="">All Status</option>
                                <option value="true">Active</option>
                                <option value="false">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Doctors Grid */}
            <div className="doctors-grid">
                {loading ? (
                    <div className="admin-loading-spinner d-flex justify-content-center align-items-center p-5">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                ) : doctors.length === 0 ? (
                    <div className="empty-state text-center p-5">
                        <i className="bi bi-person-badge" style={{fontSize: '4rem', color: '#0077B6'}}></i>
                        <h3 className="mt-3">No doctors found</h3>
                        <p className="text-muted mb-4">
                            {Object.values(filters).some(filter => filter !== '') 
                                ? 'No doctors match your current filters.' 
                                : 'No doctors have been added yet. Click "Populate Doctors" to add sample doctors or "Add New Doctor" to create one manually.'
                            }
                        </p>
                        {Object.values(filters).some(filter => filter !== '') ? (
                            <button 
                                className="admin-btn btn btn-secondary"
                                onClick={() => {
                                    setFilters({ specialization: '', department: '', isActive: '' })
                                    setCurrentPage(1)
                                }}
                            >
                                Clear Filters
                            </button>
                        ) : (
                            <div className="d-flex gap-2 justify-content-center">
                                <button 
                                    className="admin-btn btn btn-success"
                                    onClick={populateDoctors}
                                >
                                    <i className="bi bi-download me-2"></i>
                                    Populate Doctors
                                </button>
                                <button 
                                    className="admin-btn btn btn-primary"
                                    onClick={() => openModal('add')}
                                >
                                    <i className="bi bi-person-plus me-2"></i>
                                    Add New Doctor
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    doctors.map((doctor) => (
                        <div key={doctor._id} className="doctor-card">
                            <div className="doctor-card-header">
                                <div className="doctor-info-primary">
                                    <div className="doctor-avatar">
                                        <span>{doctor.name[0].toUpperCase()}</span>
                                    </div>
                                    <div className="doctor-main-info">
                                        <h3>{doctor.name}</h3>
                                        <div className="doctor-specialties">
                                            <span className="specialty-tag">{doctor.specialization}</span>
                                            <span className="department-tag">{doctor.department}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="doctor-status">
                                    <span className={`status-indicator ${doctor.isActive ? 'active' : 'inactive'}`}>
                                        {doctor.isActive ? 'Active' : 'Inactive'}
                                    </span>
                                </div>
                            </div>
                            
                            <div className="doctor-card-body">
                                <div className="info-grid">
                                    <div className="info-item">
                                        <span className="info-label">Experience</span>
                                        <span className="info-value">{doctor.experience} years</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">Fee</span>
                                        <span className="info-value">${doctor.consultationFee}</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">Rating</span>
                                        <span className="info-value">{doctor.rating}/5</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">Patients</span>
                                        <span className="info-value">{doctor.totalPatients}</span>
                                    </div>
                                </div>

                                <div className="contact-info">
                                    <div className="contact-item">
                                        <span className="contact-label">Email:</span>
                                        <span className="contact-value">{doctor.email}</span>
                                    </div>
                                    <div className="contact-item">
                                        <span className="contact-label">Phone:</span>
                                        <span className="contact-value">{doctor.phone}</span>
                                    </div>
                                </div>

                                {doctor.bio && (
                                    <div className="doctor-bio">
                                        <p>{doctor.bio.length > 150 ? `${doctor.bio.substring(0, 150)}...` : doctor.bio}</p>
                                    </div>
                                )}
                            </div>

                            <div className="doctor-card-footer">
                                <div className="qualification">
                                    <span className="qualification-tag">{doctor.qualification}</span>
                                </div>
                                <div className="action-buttons">
                                    <button
                                        className="btn-icon btn-icon-view"
                                        onClick={() => openModal('view', doctor)}
                                        title="View Details"
                                    >
                                        <FaEye />
                                    </button>
                                    <button
                                        className="btn-icon btn-icon-edit"
                                        onClick={() => openModal('edit', doctor)}
                                        title="Edit Doctor"
                                    >
                                        <FaEdit />
                                    </button>
                                    <button
                                        className={`btn-icon ${doctor.isActive ? 'btn-icon-pause' : 'btn-icon-play'}`}
                                        onClick={() => toggleDoctorStatus(doctor._id, doctor.isActive)}
                                        title={doctor.isActive ? 'Deactivate' : 'Activate'}
                                    >
                                        {doctor.isActive ? <FaPause /> : <FaPlay />}
                                    </button>
                                    <button
                                        className="btn-icon btn-icon-delete"
                                        onClick={() => handleDeleteDoctor(doctor._id)}
                                        title="Delete Doctor"
                                    >
                                        <FaTrash />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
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

            {/* SlideDialog */}
            <SlideDialog
                isOpen={showModal}
                onClose={closeModal}
                title={
                    modalType === 'view' ? 'Doctor Details' :
                    modalType === 'add' ? 'Add New Doctor' :
                    'Edit Doctor'
                }
                size={modalType === 'view' ? 'large' : 'medium'}
                highlight={true}
            >

                        {modalType === 'view' && selectedDoctor && (
                            <div className="doctor-details-modal">
                                <div className="doctor-view-header">
                                    <div className="doctor-view-avatar">
                                        <span>{selectedDoctor.name[0].toUpperCase()}</span>
                                    </div>
                                    <div className="doctor-view-info">
                                        <h4>{selectedDoctor.name}</h4>
                                        <div className="doctor-view-tags">
                                            <span className="specialty-tag">{selectedDoctor.specialization}</span>
                                            <span className="department-tag">{selectedDoctor.department}</span>
                                            <span className={`status-badge ${selectedDoctor.isActive ? 'status-confirmed' : 'status-cancelled'}`}>
                                                {selectedDoctor.isActive ? 'Active' : 'Inactive'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="doctor-view-content">
                                    <div className="view-section">
                                        <h6 className="section-title">
                                            <i className="bi bi-person me-2"></i>
                                            Personal Information
                                        </h6>
                                        <div className="info-row">
                                            <div className="info-col">
                                                <span className="info-label">Name</span>
                                                <span className="info-value">{selectedDoctor.name}</span>
                                            </div>
                                            <div className="info-col">
                                                <span className="info-label">Email</span>
                                                <span className="info-value">{selectedDoctor.email}</span>
                                            </div>
                                            <div className="info-col">
                                                <span className="info-label">Phone</span>
                                                <span className="info-value">{selectedDoctor.phone}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="view-section">
                                        <h6 className="section-title">
                                            <i className="bi bi-briefcase me-2"></i>
                                            Professional Information
                                        </h6>
                                        <div className="info-row">
                                            <div className="info-col">
                                                <span className="info-label">Specialization</span>
                                                <span className="info-value">{selectedDoctor.specialization}</span>
                                            </div>
                                            <div className="info-col">
                                                <span className="info-label">Department</span>
                                                <span className="info-value">{selectedDoctor.department}</span>
                                            </div>
                                            <div className="info-col">
                                                <span className="info-label">Qualification</span>
                                                <span className="info-value">{selectedDoctor.qualification}</span>
                                            </div>
                                            <div className="info-col">
                                                <span className="info-label">Experience</span>
                                                <span className="info-value">{selectedDoctor.experience} years</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="view-section">
                                        <h6 className="section-title">
                                            <i className="bi bi-graph-up me-2"></i>
                                            Performance Metrics
                                        </h6>
                                        <div className="metrics-grid">
                                            <div className="metric-card">
                                                <span className="metric-label">Consultation Fee</span>
                                                <span className="metric-value">${selectedDoctor.consultationFee}</span>
                                            </div>
                                            <div className="metric-card">
                                                <span className="metric-label">Rating</span>
                                                <span className="metric-value">{selectedDoctor.rating}/5</span>
                                            </div>
                                            <div className="metric-card">
                                                <span className="metric-label">Total Patients</span>
                                                <span className="metric-value">{selectedDoctor.totalPatients}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {selectedDoctor.bio && (
                                        <div className="view-section">
                                            <h6 className="section-title">
                                                <i className="bi bi-file-text me-2"></i>
                                                Biography
                                            </h6>
                                            <div className="bio-content">
                                                <p>{selectedDoctor.bio}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {(modalType === 'add' || modalType === 'edit') && (
                            <div className="doctor-form">
                                <div className="form-section-header">
                                    <h6>
                                        <i className="bi bi-info-circle me-2"></i>
                                        Basic Information
                                    </h6>
                                </div>
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="form-label">
                                                <i className="bi bi-person me-1"></i>
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={modalData.name || ''}
                                                onChange={(e) => setModalData(prev => ({
                                                    ...prev,
                                                    name: e.target.value
                                                }))}
                                                placeholder="Enter doctor's full name"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="form-label">
                                                <i className="bi bi-envelope me-1"></i>
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                value={modalData.email || ''}
                                                onChange={(e) => setModalData(prev => ({
                                                    ...prev,
                                                    email: e.target.value
                                                }))}
                                                placeholder="Enter email address"
                                            />
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="form-section-header">
                                    <h6>
                                        <i className="bi bi-telephone me-2"></i>
                                        Contact Information
                                    </h6>
                                </div>
                                <div className="row">
                                    <div className="col-md-12">
                                        <div className="form-group">
                                            <label className="form-label">
                                                <i className="bi bi-phone me-1"></i>
                                                Phone Number
                                            </label>
                                            <input
                                                type="tel"
                                                className="form-control"
                                                value={modalData.phone || ''}
                                                onChange={(e) => setModalData(prev => ({
                                                    ...prev,
                                                    phone: e.target.value
                                                }))}
                                                placeholder="Enter phone number"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="form-section-header">
                                    <h6>
                                        <i className="bi bi-briefcase me-2"></i>
                                        Professional Details
                                    </h6>
                                </div>
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="form-label">
                                                <i className="bi bi-stethoscope me-1"></i>
                                                Specialization
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={modalData.specialization || ''}
                                                onChange={(e) => setModalData(prev => ({
                                                    ...prev,
                                                    specialization: e.target.value
                                                }))}
                                                placeholder="e.g., Cardiology, Neurology"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="form-label">
                                                <i className="bi bi-building me-1"></i>
                                                Department
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={modalData.department || ''}
                                                onChange={(e) => setModalData(prev => ({
                                                    ...prev,
                                                    department: e.target.value
                                                }))}
                                                placeholder="Enter department"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="form-label">
                                                <i className="bi bi-award me-1"></i>
                                                Qualification
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={modalData.qualification || ''}
                                                onChange={(e) => setModalData(prev => ({
                                                    ...prev,
                                                    qualification: e.target.value
                                                }))}
                                                placeholder="e.g., MD, MBBS"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="form-label">
                                                <i className="bi bi-calendar-check me-1"></i>
                                                Experience (years)
                                            </label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                value={modalData.experience || ''}
                                                onChange={(e) => setModalData(prev => ({
                                                    ...prev,
                                                    experience: parseInt(e.target.value) || 0
                                                }))}
                                                placeholder="Years of experience"
                                                min="0"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="form-label">
                                                <i className="bi bi-currency-dollar me-1"></i>
                                                Consultation Fee
                                            </label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                value={modalData.consultationFee || ''}
                                                onChange={(e) => setModalData(prev => ({
                                                    ...prev,
                                                    consultationFee: parseInt(e.target.value) || 0
                                                }))}
                                                placeholder="Enter consultation fee"
                                                min="0"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-group">
                                            <label className="form-label">
                                                <i className="bi bi-toggle-on me-1"></i>
                                                Status
                                            </label>
                                            <div className="status-toggle-wrapper">
                                                <div className="form-check form-switch">
                                                    <input
                                                        className="form-check-input"
                                                        type="checkbox"
                                                        id="doctorActive"
                                                        checked={modalData.isActive || false}
                                                        onChange={(e) => setModalData(prev => ({
                                                            ...prev,
                                                            isActive: e.target.checked
                                                        }))}
                                                    />
                                                    <label className="form-check-label" htmlFor="doctorActive">
                                                        {modalData.isActive ? 'Active' : 'Inactive'}
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">
                                        <i className="bi bi-file-text me-1"></i>
                                        Biography
                                    </label>
                                    <textarea
                                        className="form-control"
                                        rows="4"
                                        value={modalData.bio || ''}
                                        onChange={(e) => setModalData(prev => ({
                                            ...prev,
                                            bio: e.target.value
                                        }))}
                                        placeholder="Enter doctor's biography or description..."
                                    />
                                </div>
                            </div>
                        )}

                        <div className="modal-footer">
                            <button className="btn-admin btn-secondary" onClick={closeModal}>
                                Cancel
                            </button>
                            {(modalType === 'add' || modalType === 'edit') && (
                                <button 
                                    className="btn-admin btn-primary"
                                    onClick={handleModalSubmit}
                                >
                                    {modalType === 'add' ? 'Add Doctor' : 'Update Doctor'}
                                </button>
                            )}
                        </div>
            </SlideDialog>
        </div>
    )
}

export default Doctors
