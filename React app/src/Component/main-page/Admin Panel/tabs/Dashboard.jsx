import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import StatCard from '../components/StatCard'
import StatusBadge from '../components/StatusBadge'
import '../components/CommonComponents.css'

const Dashboard = () => {
    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchDashboardStats()
    }, [])

    const fetchDashboardStats = async () => {
        try {
            const token = localStorage.getItem('adminToken')
            
            // Check if token exists
            if (!token) {
                toast.error('Authentication required. Please login again.')
                setLoading(false)
                return
            }

            // Check if endpoint is configured
            if (!process.env.REACT_APP_ENDPOINT) {
                toast.error('API endpoint not configured. Please check your environment variables.')
                console.error('REACT_APP_ENDPOINT is not defined')
                setLoading(false)
                return
            }

            const response = await axios.get(process.env.REACT_APP_ENDPOINT + '/admin/dashboard/stats', {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            })

            if (response.data.code === 200) {
                setStats(response.data.data)
            } else {
                toast.error(response.data.message || 'Failed to fetch dashboard statistics')
                console.error('API Response:', response.data)
            }
        } catch (error) {
            console.error('Dashboard Stats Error:', error)
            
            // Handle different error types
            if (error.response) {
                // Server responded with error status
                const status = error.response.status
                const message = error.response.data?.message || 'Failed to fetch dashboard statistics'
                
                if (status === 401) {
                    toast.error('Session expired. Please login again.')
                    // Optionally redirect to login
                    localStorage.removeItem('adminToken')
                    setTimeout(() => {
                        window.location.href = '/admin-login'
                    }, 2000)
                } else if (status === 403) {
                    toast.error('Access denied. You do not have permission to view this data.')
                } else if (status === 500) {
                    toast.error('Server error. Please try again later.')
                } else {
                    toast.error(message)
                }
            } else if (error.request) {
                // Request was made but no response received
                toast.error('Network error. Please check your internet connection.')
                console.error('Network Error:', error.request)
            } else {
                // Something else happened
                toast.error(error.message || 'Failed to fetch dashboard statistics')
            }
        } finally {
            setLoading(false)
        }
    }

    const populateDoctors = async () => {
        try {
            const token = localStorage.getItem('adminToken')
            const response = await axios.post(process.env.REACT_APP_ENDPOINT + '/admin/populate-doctors', {}, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })

            if (response.data.code === 201) {
                toast.success(`Successfully populated ${response.data.data.length} doctors`)
                fetchDashboardStats() // Refresh stats
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to populate doctors')
        }
    }

    const syncAppointments = async () => {
        try {
            const token = localStorage.getItem('adminToken')
            const response = await axios.post(process.env.REACT_APP_ENDPOINT + '/admin/sync-appointments', {}, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })

            if (response.data.code === 200) {
                toast.success(response.data.message)
                fetchDashboardStats() // Refresh stats
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to sync appointments')
        }
    }

    if (loading) {
        return (
            <div className="admin-loading-spinner d-flex justify-content-center align-items-center p-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        )
    }

    return (
        <div className="admin-dashboard">
            {/* Quick Actions */}
            <div className="admin-card card mb-4">
                <div className="admin-card-header card-header d-flex justify-content-between align-items-center">
                    <h3 className="admin-card-title card-title mb-0">Quick Actions</h3>
                </div>
                <div className="card-body">
                    <div className="d-flex gap-3 flex-wrap">
                        <button className="quick-action-btn admin-btn btn-primary" onClick={populateDoctors}>
                            <i className="bi bi-person-plus"></i>
                            Populate Doctors
                        </button>
                        <button className="quick-action-btn admin-btn" style={{background: '#2A3D53', border: 'none', color: 'white'}} onClick={syncAppointments}>
                            <i className="bi bi-arrow-repeat"></i>
                            Sync Appointments
                        </button>
                    </div>
                </div>
            </div>

            {/* Statistics Cards */}
            <div className="admin-stats-grid row g-4 mb-4">
                <div className="col-md-3 col-sm-6 w-100">
                    <StatCard
                        title="Total Patients"
                        value={stats?.totalPatients || 0}
                        change="+12% from last month"
                        changeType="success"
                        icon={<i className="bi bi-people"></i>}
                        headerColor="#0077B6"
                    />
                </div>

                <div className="col-md-3 col-sm-6 w-100">
                    <StatCard
                        title="Total Doctors"
                        value={stats?.totalDoctors || 0}
                        change="+2 new this month"
                        changeType="success"
                        icon={<i className="bi bi-person-badge"></i>}
                        headerColor="#00B4D8"
                    />
                </div>

                <div className="col-md-3 col-sm-6 w-100">
                    <StatCard
                        title="Pending Appointments"
                        value={stats?.pendingAppointments || 0}
                        change="Requires attention"
                        changeType="muted"
                        icon={<i className="bi bi-clock"></i>}
                        headerColor="#FECC53"
                    />
                </div>

                <div className="col-md-3 col-sm-6 w-100">
                    <StatCard
                        title="Total Revenue"
                        value={`$${stats?.totalRevenue || 0}`}
                        change="+8% from last month"
                        changeType="success"
                        icon={<i className="bi bi-currency-dollar"></i>}
                        headerColor="#2A3D53"
                    />
                </div>
            </div>

            {/* Appointment Status Overview */}
            <div className="admin-card card mb-4">
                <div className="admin-card-header card-header">
                    <h3 className="admin-card-title card-title mb-0">Appointment Status Overview</h3>
                </div>
                <div className="card-body">
                    <div className="row">
                        <div className="col-md-3 col-sm-6 mb-3">
                            <div className="text-center p-3 border rounded" style={{borderColor: '#00B4D8'}}>
                                <h4 style={{color: '#00B4D8'}}>{stats?.confirmedAppointments || 0}</h4>
                                <p className="mb-0">Confirmed</p>
                            </div>
                        </div>
                        <div className="col-md-3 col-sm-6 mb-3">
                            <div className="text-center p-3 border rounded" style={{borderColor: '#FECC53'}}>
                                <h4 style={{color: '#FECC53'}}>{stats?.pendingAppointments || 0}</h4>
                                <p className="mb-0">Pending</p>
                            </div>
                        </div>
                        <div className="col-md-3 col-sm-6 mb-3">
                            <div className="text-center p-3 border rounded" style={{borderColor: '#0077B6'}}>
                                <h4 style={{color: '#0077B6'}}>{stats?.completedAppointments || 0}</h4>
                                <p className="mb-0">Completed</p>
                            </div>
                        </div>
                        <div className="col-md-3 col-sm-6 mb-3">
                            <div className="text-center p-3 border rounded" style={{borderColor: '#2A3D53'}}>
                                <h4 style={{color: '#2A3D53'}}>{stats?.cancelledAppointments || 0}</h4>
                                <p className="mb-0">Cancelled</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Revenue Breakdown */}
            <div className="row mb-4">
                <div className="col-md-6">
                    <div className="admin-card card h-100">
                        <div className="admin-card-header card-header">
                            <h3 className="admin-card-title card-title mb-0">Revenue Breakdown</h3>
                        </div>
                        <div className="card-body">
                            <div className="admin-revenue-breakdown">
                                <div className="admin-revenue-item d-flex justify-content-between align-items-center p-2 mb-2 bg-light rounded">
                                    <span>Monthly Revenue</span>
                                    <strong className="text-success">${stats?.monthlyRevenue || 0}</strong>
                                </div>
                                <div className="admin-revenue-item d-flex justify-content-between align-items-center p-2 mb-2 bg-light rounded">
                                    <span>Weekly Revenue</span>
                                    <strong className="text-success">${stats?.weeklyRevenue || 0}</strong>
                                </div>
                                <div className="admin-revenue-item d-flex justify-content-between align-items-center p-2 mb-2 bg-light rounded">
                                    <span>Average Consultation Fee</span>
                                    <strong className="text-success">${stats?.averageConsultationFee || 0}</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="admin-card card h-100">
                        <div className="admin-card-header card-header">
                            <h3 className="admin-card-title card-title mb-0">Top Doctors by Patients</h3>
                        </div>
                        <div className="card-body">
                            <div className="admin-doctor-list">
                                {stats?.doctorUtilization?.slice(0, 5).map((doctor, index) => (
                                    <div key={index} className="admin-doctor-item d-flex justify-content-between align-items-center p-2 mb-2 bg-light rounded">
                                        <span>{doctor._id}</span>
                                        <span className="badge bg-primary">{doctor.patientCount} patients</span>
                                    </div>
                                )) || (
                                    <p className="text-muted">No data available</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Appointments */}
            <div className="admin-card card">
                <div className="admin-card-header card-header">
                    <h3 className="admin-card-title card-title mb-0">Recent Appointments</h3>
                </div>
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="admin-table table table-striped">
                            <thead>
                                <tr>
                                    <th>Patient</th>
                                    <th>Doctor</th>
                                    <th>Date</th>
                                    <th>Time</th>
                                    <th>Status</th>
                                    <th>Fee</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stats?.recentAppointments?.map((appointment, index) => (
                                    <tr key={index}>
                                        <td>{appointment.patientName}</td>
                                        <td>{appointment.doctorName}</td>
                                        <td>{appointment.appointmentDate}</td>
                                        <td>{appointment.appointmentTime}</td>
                                        <td>
                                            <StatusBadge status={appointment.status} />
                                        </td>
                                        <td>${appointment.consultationFee || 0}</td>
                                    </tr>
                                )) || (
                                    <tr>
                                        <td colSpan="6" className="text-center text-muted">
                                            No recent appointments
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard
