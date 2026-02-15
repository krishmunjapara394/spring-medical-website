import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import './Settings.css'

const Settings = () => {
    const [adminData, setAdminData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState('profile')
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    })
    const [showPasswords, setShowPasswords] = useState({
        currentPassword: false,
        newPassword: false,
        confirmPassword: false
    })

    useEffect(() => {
        fetchAdminData()
    }, [])

    const fetchAdminData = async () => {
        try {
            const token = localStorage.getItem('adminToken')
            const response = await axios.get(process.env.REACT_APP_ENDPOINT + '/admin/verify', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })

            if (response.data.code === 200) {
                setAdminData(response.data.data)
                setFormData(prev => ({
                    ...prev,
                    name: response.data.data.name,
                    email: response.data.data.email
                }))
            }
        } catch (error) {
            toast.error('Failed to fetch admin data')
        }
        setLoading(false)
    }

    const handleInputChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const togglePasswordVisibility = (field) => {
        setShowPasswords(prev => ({
            ...prev,
            [field]: !prev[field]
        }))
    }

    const handleProfileUpdate = async (e) => {
        e.preventDefault()
        try {
            const token = localStorage.getItem('adminToken')
            const response = await axios.put(
                `${process.env.REACT_APP_ENDPOINT}/admin/profile`,
                {
                    name: formData.name,
                    email: formData.email
                },
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            )

            if (response.data.code === 200) {
                toast.success('Profile updated successfully')
                setAdminData(prev => ({
                    ...prev,
                    name: formData.name,
                    email: formData.email
                }))
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update profile')
        }
    }

    const handlePasswordChange = async (e) => {
        e.preventDefault()
        
        if (formData.newPassword !== formData.confirmPassword) {
            toast.error('New passwords do not match')
            return
        }

        if (formData.newPassword.length < 6) {
            toast.error('Password must be at least 6 characters long')
            return
        }

        try {
            const token = localStorage.getItem('adminToken')
            const response = await axios.put(
                `${process.env.REACT_APP_ENDPOINT}/admin/change-password`,
                {
                    currentPassword: formData.currentPassword,
                    newPassword: formData.newPassword
                },
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            )

            if (response.data.code === 200) {
                toast.success('Password changed successfully')
                setFormData(prev => ({
                    ...prev,
                    currentPassword: '',
                    newPassword: '',
                    confirmPassword: ''
                }))
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to change password')
        }
    }

    const handleSystemSettings = async (settings) => {
        try {
            const token = localStorage.getItem('adminToken')
            const response = await axios.put(
                `${process.env.REACT_APP_ENDPOINT}/admin/system-settings`,
                settings,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            )

            if (response.data.code === 200) {
                toast.success('System settings updated successfully')
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update system settings')
        }
    }

    const tabs = [
        { id: 'profile', label: 'Profile', icon: 'bi bi-person' },
        { id: 'password', label: 'Password', icon: 'bi bi-lock' },
        { id: 'system', label: 'System', icon: 'bi bi-gear' },
        { id: 'notifications', label: 'Notifications', icon: 'bi bi-bell' }
    ]

    if (loading) {
        return (
            <div className="loading-spinner">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        )
    }

    return (
        <div className="settings">
            <div className="settings-container">
                <div className="settings-sidebar">
                    <div className="admin-card settings-nav-card">
                        <div className="admin-card-header">
                            <h3 className="admin-card-title">
                                <i className="bi bi-gear me-2"></i>
                                Settings
                            </h3>
                        </div>
                        <nav className="settings-nav">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    className={`settings-nav-item ${activeTab === tab.id ? 'active' : ''}`}
                                    onClick={() => setActiveTab(tab.id)}
                                >
                                    <div className="settings-nav-icon">
                                        <i className={tab.icon}></i>
                                    </div>
                                    <span className="settings-nav-label">{tab.label}</span>
                                    {activeTab === tab.id && <div className="settings-nav-indicator"></div>}
                                </button>
                            ))}
                        </nav>
                    </div>
                </div>

                <div className="settings-content-area">
                    <div className="admin-card settings-main-card">
                        <div className="admin-card-header">
                            <div className="d-flex align-items-center gap-2">
                                <div className="settings-page-icon">
                                    <i className={tabs.find(tab => tab.id === activeTab)?.icon}></i>
                                </div>
                                <h3 className="admin-card-title mb-0">
                                    {tabs.find(tab => tab.id === activeTab)?.label} Settings
                                </h3>
                            </div>
                        </div>

                        {/* Profile Tab */}
                        {activeTab === 'profile' && (
                            <div className="settings-content">
                                <div className="settings-profile-section">
                                    <div className="profile-avatar-section">
                                        <div className="profile-avatar">
                                            <i className="bi bi-person-circle"></i>
                                        </div>
                                        <h5 className="profile-name">{adminData?.name || 'Admin User'}</h5>
                                        <p className="profile-email">{adminData?.email || ''}</p>
                                    </div>
                                </div>

                                <form onSubmit={handleProfileUpdate} className="settings-form">
                                    <div className="form-section">
                                        <h6 className="form-section-title">
                                            <i className="bi bi-info-circle me-2"></i>
                                            Personal Information
                                        </h6>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <div className="form-group settings-form-group">
                                                    <label className="form-label">
                                                        <i className="bi bi-person me-1"></i>
                                                        Full Name
                                                    </label>
                                                    <div className="form-input-wrapper">
                                                        <input
                                                            type="text"
                                                            className="form-control settings-input"
                                                            name="name"
                                                            value={formData.name}
                                                            onChange={handleInputChange}
                                                            required
                                                            placeholder="Enter your full name"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-md-6">
                                                <div className="form-group settings-form-group">
                                                    <label className="form-label">
                                                        <i className="bi bi-envelope me-1"></i>
                                                        Email Address
                                                    </label>
                                                    <div className="form-input-wrapper">
                                                        <input
                                                            type="email"
                                                            className="form-control settings-input"
                                                            name="email"
                                                            value={formData.email}
                                                            onChange={handleInputChange}
                                                            required
                                                            placeholder="Enter your email"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="form-section">
                                        <h6 className="form-section-title">
                                            <i className="bi bi-shield-check me-2"></i>
                                            Account Information
                                        </h6>
                                        <div className="row">
                                            <div className="col-md-4">
                                                <div className="form-group settings-form-group">
                                                    <label className="form-label">
                                                        <i className="bi bi-person-badge me-1"></i>
                                                        Role
                                                    </label>
                                                    <div className="form-input-wrapper">
                                                        <input
                                                            type="text"
                                                            className="form-control settings-input"
                                                            value={adminData?.role || 'Admin'}
                                                            disabled
                                                        />
                                                        <i className="bi bi-lock-fill input-lock-icon"></i>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <div className="form-group settings-form-group">
                                                    <label className="form-label">
                                                        <i className="bi bi-clock-history me-1"></i>
                                                        Last Login
                                                    </label>
                                                    <div className="form-input-wrapper">
                                                        <input
                                                            type="text"
                                                            className="form-control settings-input"
                                                            value={adminData?.lastLogin ? new Date(adminData.lastLogin).toLocaleString() : 'Never'}
                                                            disabled
                                                        />
                                                        <i className="bi bi-lock-fill input-lock-icon"></i>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <div className="form-group settings-form-group">
                                                    <label className="form-label">
                                                        <i className="bi bi-calendar-event me-1"></i>
                                                        Account Created
                                                    </label>
                                                    <div className="form-input-wrapper">
                                                        <input
                                                            type="text"
                                                            className="form-control settings-input"
                                                            value={adminData?.createdAt ? new Date(adminData.createdAt).toLocaleString() : ''}
                                                            disabled
                                                        />
                                                        <i className="bi bi-lock-fill input-lock-icon"></i>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-actions">
                                        <button type="submit" className="btn-admin btn-primary btn-save">
                                            <i className="bi bi-check-lg me-2"></i>
                                            Save Changes
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {/* Password Tab */}
                        {activeTab === 'password' && (
                            <div className="settings-content">
                                <div className="password-change-header">
                                    <div className="password-icon-wrapper">
                                        <i className="bi bi-shield-lock"></i>
                                    </div>
                                    <h5>Change Your Password</h5>
                                    <p>Ensure your account is using a strong, unique password.</p>
                                </div>

                                <form onSubmit={handlePasswordChange} className="settings-form">
                                    <div className="form-section">
                                        <div className="form-group settings-form-group">
                                            <label className="form-label">
                                                <i className="bi bi-key me-1"></i>
                                                Current Password
                                            </label>
                                            <div className="form-input-wrapper">
                                                <input
                                                    type={showPasswords.currentPassword ? "text" : "password"}
                                                    className="form-control settings-input"
                                                    name="currentPassword"
                                                    value={formData.currentPassword}
                                                    onChange={handleInputChange}
                                                    required
                                                    placeholder="Enter your current password"
                                                />
                                                <i 
                                                    className={`bi ${showPasswords.currentPassword ? 'bi-eye' : 'bi-eye-slash'} password-toggle`}
                                                    onClick={() => togglePasswordVisibility('currentPassword')}
                                                    style={{ cursor: 'pointer' }}
                                                ></i>
                                            </div>
                                        </div>

                                        <div className="form-group settings-form-group">
                                            <label className="form-label">
                                                <i className="bi bi-key-fill me-1"></i>
                                                New Password
                                            </label>
                                            <div className="form-input-wrapper">
                                                <input
                                                    type={showPasswords.newPassword ? "text" : "password"}
                                                    className="form-control settings-input"
                                                    name="newPassword"
                                                    value={formData.newPassword}
                                                    onChange={handleInputChange}
                                                    required
                                                    minLength="6"
                                                    placeholder="Enter your new password (min 6 characters)"
                                                />
                                                <i 
                                                    className={`bi ${showPasswords.newPassword ? 'bi-eye' : 'bi-eye-slash'} password-toggle`}
                                                    onClick={() => togglePasswordVisibility('newPassword')}
                                                    style={{ cursor: 'pointer' }}
                                                ></i>
                                            </div>
                                            <small className="form-text text-muted">
                                                <i className="bi bi-info-circle me-1"></i>
                                                Password must be at least 6 characters long
                                            </small>
                                        </div>

                                        <div className="form-group settings-form-group">
                                            <label className="form-label">
                                                <i className="bi bi-key-fill me-1"></i>
                                                Confirm New Password
                                            </label>
                                            <div className="form-input-wrapper">
                                                <input
                                                    type={showPasswords.confirmPassword ? "text" : "password"}
                                                    className="form-control settings-input"
                                                    name="confirmPassword"
                                                    value={formData.confirmPassword}
                                                    onChange={handleInputChange}
                                                    required
                                                    minLength="6"
                                                    placeholder="Confirm your new password"
                                                />
                                                <i 
                                                    className={`bi ${showPasswords.confirmPassword ? 'bi-eye' : 'bi-eye-slash'} password-toggle`}
                                                    onClick={() => togglePasswordVisibility('confirmPassword')}
                                                    style={{ cursor: 'pointer' }}
                                                ></i>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-actions">
                                        <button type="submit" className="btn-admin btn-primary btn-save">
                                            <i className="bi bi-shield-check me-2"></i>
                                            Update Password
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {/* System Tab */}
                        {activeTab === 'system' && (
                            <div className="settings-content">
                                <div className="system-settings">
                                    <h5 className="section-title">
                                        <i className="bi bi-sliders me-2"></i>
                                        General Settings
                                    </h5>
                                    <div className="settings-list">
                                        <div className="setting-item-card">
                                            <div className="setting-item-icon">
                                                <i className="bi bi-calendar-check"></i>
                                            </div>
                                            <div className="setting-item-content">
                                                <div className="setting-info">
                                                    <h6>Appointment Booking</h6>
                                                    <p>Allow patients to book appointments online</p>
                                                </div>
                                                <div className="setting-control">
                                                    <label className="switch">
                                                        <input type="checkbox" defaultChecked />
                                                        <span className="slider"></span>
                                                    </label>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="setting-item-card">
                                            <div className="setting-item-icon email-icon">
                                                <i className="bi bi-envelope"></i>
                                            </div>
                                            <div className="setting-item-content">
                                                <div className="setting-info">
                                                    <h6>Email Notifications</h6>
                                                    <p>Send email notifications for new appointments</p>
                                                </div>
                                                <div className="setting-control">
                                                    <label className="switch">
                                                        <input type="checkbox" defaultChecked />
                                                        <span className="slider"></span>
                                                    </label>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="setting-item-card warning-card">
                                            <div className="setting-item-icon warning-icon">
                                                <i className="bi bi-tools"></i>
                                            </div>
                                            <div className="setting-item-content">
                                                <div className="setting-info">
                                                    <h6>Maintenance Mode</h6>
                                                    <p>Put the system in maintenance mode</p>
                                                </div>
                                                <div className="setting-control">
                                                    <label className="switch">
                                                        <input type="checkbox" />
                                                        <span className="slider"></span>
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="system-info">
                                    <h5 className="section-title">
                                        <i className="bi bi-info-circle me-2"></i>
                                        System Information
                                    </h5>
                                    <div className="info-grid">
                                        <div className="info-card">
                                            <div className="info-icon">
                                                <i className="bi bi-code-square"></i>
                                            </div>
                                            <div className="info-content">
                                                <span className="info-label">Version</span>
                                                <span className="info-value">1.0.0</span>
                                            </div>
                                        </div>
                                        <div className="info-card">
                                            <div className="info-icon">
                                                <i className="bi bi-database"></i>
                                            </div>
                                            <div className="info-content">
                                                <span className="info-label">Database</span>
                                                <span className="info-value">MongoDB</span>
                                            </div>
                                        </div>
                                        <div className="info-card">
                                            <div className="info-icon">
                                                <i className="bi bi-server"></i>
                                            </div>
                                            <div className="info-content">
                                                <span className="info-label">Server</span>
                                                <span className="info-value">Node.js</span>
                                            </div>
                                        </div>
                                        <div className="info-card">
                                            <div className="info-icon">
                                                <i className="bi bi-browser-chrome"></i>
                                            </div>
                                            <div className="info-content">
                                                <span className="info-label">Frontend</span>
                                                <span className="info-value">React</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Notifications Tab */}
                        {activeTab === 'notifications' && (
                            <div className="settings-content">
                                <div className="notification-settings">
                                    <div className="notification-header">
                                        <div className="notification-icon-wrapper">
                                            <i className="bi bi-bell"></i>
                                        </div>
                                        <h5>Notification Preferences</h5>
                                        <p>Manage how and when you receive notifications</p>
                                    </div>
                                    
                                    <div className="settings-list">
                                        <div className="setting-item-card">
                                            <div className="setting-item-icon notification-icon-1">
                                                <i className="bi bi-calendar-plus"></i>
                                            </div>
                                            <div className="setting-item-content">
                                                <div className="setting-info">
                                                    <h6>New Appointment Alerts</h6>
                                                    <p>Get notified when new appointments are booked</p>
                                                </div>
                                                <div className="setting-control">
                                                    <label className="switch">
                                                        <input type="checkbox" id="newAppointment" defaultChecked />
                                                        <span className="slider"></span>
                                                    </label>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="setting-item-card">
                                            <div className="setting-item-icon notification-icon-2">
                                                <i className="bi bi-clock-history"></i>
                                            </div>
                                            <div className="setting-item-content">
                                                <div className="setting-info">
                                                    <h6>Appointment Reminders</h6>
                                                    <p>Send reminders before appointments</p>
                                                </div>
                                                <div className="setting-control">
                                                    <label className="switch">
                                                        <input type="checkbox" id="appointmentReminder" defaultChecked />
                                                        <span className="slider"></span>
                                                    </label>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="setting-item-card">
                                            <div className="setting-item-icon notification-icon-3">
                                                <i className="bi bi-arrow-repeat"></i>
                                            </div>
                                            <div className="setting-item-content">
                                                <div className="setting-info">
                                                    <h6>System Updates</h6>
                                                    <p>Receive notifications about system updates</p>
                                                </div>
                                                <div className="setting-control">
                                                    <label className="switch">
                                                        <input type="checkbox" id="systemUpdates" />
                                                        <span className="slider"></span>
                                                    </label>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="setting-item-card">
                                            <div className="setting-item-icon notification-icon-4">
                                                <i className="bi bi-envelope-paper"></i>
                                            </div>
                                            <div className="setting-item-content">
                                                <div className="setting-info">
                                                    <h6>Email Notifications</h6>
                                                    <p>Receive notifications via email</p>
                                                </div>
                                                <div className="setting-control">
                                                    <label className="switch">
                                                        <input type="checkbox" id="emailNotifications" defaultChecked />
                                                        <span className="slider"></span>
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="form-actions">
                                    <button className="btn-admin btn-primary btn-save">
                                        <i className="bi bi-check-lg me-2"></i>
                                        Save Notification Settings
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Settings


