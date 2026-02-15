import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import StatCard from '../components/StatCard'
import StatusBadge from '../components/StatusBadge'
import '../components/CommonComponents.css'
import './Appointments.css'

const Appointments = () => {
    const [appointments, setAppointments] = useState([])
    const [loading, setLoading] = useState(true)
    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        confirmed: 0,
        completed: 0,
        cancelled: 0
    })

    useEffect(() => {
        fetchAppointments()
    }, [])

    const fetchAppointments = async () => {
        try {
            setLoading(true)
            const token = localStorage.getItem('adminToken')
            
            // Fetch appointments from the original appointments collection
            const response = await axios.get(
                `${process.env.REACT_APP_ENDPOINT}/appointments`,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            )

            if (response.data.code === 200) {
                setAppointments(response.data.data)
                
                // Calculate stats
                const total = response.data.data.length
                const pending = response.data.data.filter(apt => apt.status === 'pending').length
                const confirmed = response.data.data.filter(apt => apt.status === 'confirmed').length
                const completed = response.data.data.filter(apt => apt.status === 'completed').length
                const cancelled = response.data.data.filter(apt => apt.status === 'cancelled').length
                
                setStats({ total, pending, confirmed, completed, cancelled })
            }
        } catch (error) {
            toast.error('Failed to fetch appointments')
        }
        setLoading(false)
    }

    const handleStatusUpdate = async (appointmentId, status) => {
        try {
            const token = localStorage.getItem('adminToken')
            const response = await axios.put(
                `${process.env.REACT_APP_ENDPOINT}/appointments/${appointmentId}/status`,
                { status },
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            )

            if (response.data.code === 200) {
                toast.success(`Appointment ${status} successfully`)
                fetchAppointments()
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update appointment status')
        }
    }


    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString()
    }

    const formatTime = (timeString) => {
        return timeString
    }

    return (
        <div className="appointments">
            {/* Statistics Cards */}
            <div className="admin-stats-grid appointments-stats-grid mb-4">
                <StatCard
                    title="Total Appointments"
                    value={stats.total}
                    icon={<i className="bi bi-calendar-check"></i>}
                    headerColor="#0077B6"
                />
                <StatCard
                    title="Pending"
                    value={stats.pending}
                    icon={<i className="bi bi-clock"></i>}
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
                    title="Cancelled"
                    value={stats.cancelled}
                    icon={<i className="bi bi-x-circle"></i>}
                    headerColor="#dc3545"
                />
            </div>

            {/* Appointments Table */}
            <div className="admin-card">
                <div className="admin-card-header">
                    <h3 className="admin-card-title">
                        All Appointments ({stats.total})
                    </h3>
                </div>

                {loading ? (
                    <div className="loading-spinner">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                ) : appointments.length === 0 ? (
                    <div className="empty-state-common">
                        <i className="bi bi-calendar-check"></i>
                        <h3>No appointments found</h3>
                        <p>No appointments have been booked yet.</p>
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th className="text-start">Patient</th>
                                    <th className="text-start">Email</th>
                                    <th className="text-start">Phone</th>
                                    <th className="text-start">Doctor</th>
                                    <th className="text-center">Date</th>
                                    <th className="text-center">Time</th>
                                    <th className="text-start">Reason</th>
                                    <th className="text-center">Status</th>
                                    <th className="text-center">Booked At</th>
                                    <th className="text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {appointments.map((appointment) => (
                                    <tr key={appointment._id}>
                                        <td className="text-start">{appointment.name}</td>
                                        <td className="text-start">{appointment.email}</td>
                                        <td className="text-start">{appointment.phone}</td>
                                        <td className="text-start">{appointment.doctor}</td>
                                        <td className="text-center">{formatDate(appointment.date)}</td>
                                        <td className="text-center">{formatTime(appointment.time)}</td>
                                        <td className="text-start">
                                            <span className="text-truncate d-inline-block appointment-reason" title={appointment.reason}>
                                                {appointment.reason}
                                            </span>
                                        </td>
                                        <td className="text-center">
                                            <StatusBadge status={appointment.status} />
                                        </td>
                                        <td className="text-center">{formatDate(appointment.bookedAt)}</td>
                                        <td className="text-center">
                                            <div className="appointment-actions">
                                                {appointment.status === 'pending' && (
                                                    <>
                                                        <button
                                                            className="btn-admin btn-success btn-sm"
                                                            onClick={() => handleStatusUpdate(appointment._id, 'confirmed')}
                                                            title="Confirm"
                                                        >
                                                            <i className="bi bi-check"></i>
                                                        </button>
                                                        <button
                                                            className="btn-admin btn-danger btn-sm"
                                                            onClick={() => handleStatusUpdate(appointment._id, 'cancelled')}
                                                            title="Cancel"
                                                        >
                                                            <i className="bi bi-x"></i>
                                                        </button>
                                                    </>
                                                )}
                                                {appointment.status === 'confirmed' && (
                                                    <button
                                                        className="btn-admin btn-primary btn-sm"
                                                        onClick={() => handleStatusUpdate(appointment._id, 'completed')}
                                                        title="Mark Complete"
                                                    >
                                                        <i className="bi bi-check2-all"></i>
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Appointment Status Distribution */}
            <div className="row">
                <div className="col-md-6">
                    <div className="admin-card">
                        <div className="admin-card-header">
                            <h3 className="admin-card-title">Status Distribution</h3>
                        </div>
                        <div className="status-distribution">
                            <div className="status-item">
                                <div className="status-info">
                                    <span className="status-badge status-pending">Pending</span>
                                    <span className="status-count">{stats.pending}</span>
                                </div>
                                <div className="status-bar">
                                    <div 
                                        className="status-fill pending"
                                        style={{ width: `${stats.total > 0 ? (stats.pending / stats.total) * 100 : 0}%` }}
                                    ></div>
                                </div>
                            </div>
                            
                            <div className="status-item">
                                <div className="status-info">
                                    <span className="status-badge status-confirmed">Confirmed</span>
                                    <span className="status-count">{stats.confirmed}</span>
                                </div>
                                <div className="status-bar">
                                    <div 
                                        className="status-fill confirmed"
                                        style={{ width: `${stats.total > 0 ? (stats.confirmed / stats.total) * 100 : 0}%` }}
                                    ></div>
                                </div>
                            </div>
                            
                            <div className="status-item">
                                <div className="status-info">
                                    <span className="status-badge status-completed">Completed</span>
                                    <span className="status-count">{stats.completed}</span>
                                </div>
                                <div className="status-bar">
                                    <div 
                                        className="status-fill completed"
                                        style={{ width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%` }}
                                    ></div>
                                </div>
                            </div>
                            
                            <div className="status-item">
                                <div className="status-info">
                                    <span className="status-badge status-cancelled">Cancelled</span>
                                    <span className="status-count">{stats.cancelled}</span>
                                </div>
                                <div className="status-bar">
                                    <div 
                                        className="status-fill cancelled"
                                        style={{ width: `${stats.total > 0 ? (stats.cancelled / stats.total) * 100 : 0}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="admin-card">
                        <div className="admin-card-header">
                            <h3 className="admin-card-title">Recent Activity</h3>
                        </div>
                        <div className="recent-activity">
                            {appointments.slice(0, 5).map((appointment, index) => (
                                <div key={index} className="activity-item">
                                    <div className="activity-icon">
                                        <i className="bi bi-calendar-plus"></i>
                                    </div>
                                    <div className="activity-content">
                                        <p className="activity-text">
                                            <strong>{appointment.name}</strong> booked appointment with <strong>{appointment.doctor}</strong>
                                        </p>
                                        <small className="activity-time">
                                            {formatDate(appointment.bookedAt)} at {new Date(appointment.bookedAt).toLocaleTimeString()}
                                        </small>
                                    </div>
                                    <div className="activity-status">
                                        <StatusBadge status={appointment.status} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Appointments


