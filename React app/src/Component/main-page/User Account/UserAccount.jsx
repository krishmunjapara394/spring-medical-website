import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import './UserAccount.css'

const UserAccount = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState('profile')
    const [userData, setUserData] = useState(null)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: '',
        bio: '',
        address: {
            street: '',
            city: '',
            state: '',
            zipCode: '',
            country: ''
        },
        preferences: {
            emailNotifications: true,
            smsNotifications: false,
            language: 'en'
        }
    })
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    })
    const [showPasswords, setShowPasswords] = useState({
        currentPassword: false,
        newPassword: false,
        confirmPassword: false
    })
    const [isEditing, setIsEditing] = useState(false)

    useEffect(() => {
        checkAuthAndFetchData()
    }, [])

    const checkAuthAndFetchData = async () => {
        const token = localStorage.getItem('authToken')
        if (!token) {
            toast.error('Please login to access your account')
            navigate('/Login')
            return
        }

        try {
            await fetchUserProfile()
        } catch (error) {
            console.error('Error fetching data:', error)
        } finally {
            setLoading(false)
        }
    }

    const fetchUserProfile = async () => {
        try {
            const token = localStorage.getItem('authToken')
            const response = await axios.get(process.env.REACT_APP_ENDPOINT + '/user/profile', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })

            if (response.data.code === 200) {
                const user = response.data.data
                setUserData(user)
                setFormData({
                    name: user.name || '',
                    email: user.email || '',
                    phone: user.phone || '',
                    dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : '',
                    gender: user.gender || '',
                    bio: user.bio || '',
                    address: {
                        street: user.address?.street || '',
                        city: user.address?.city || '',
                        state: user.address?.state || '',
                        zipCode: user.address?.zipCode || '',
                        country: user.address?.country || ''
                    },
                    preferences: {
                        emailNotifications: user.preferences?.emailNotifications !== undefined ? user.preferences.emailNotifications : true,
                        smsNotifications: user.preferences?.smsNotifications || false
                    }
                })
            }
        } catch (error) {
            if (error.response?.status === 401) {
                toast.error('Session expired. Please login again.')
                localStorage.removeItem('authToken')
                navigate('/Login')
            } else {
                toast.error('Failed to fetch profile data')
            }
        }
    }


    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target

        if (name.startsWith('address.')) {
            const addressField = name.split('.')[1]
            setFormData(prev => ({
                ...prev,
                address: {
                    ...prev.address,
                    [addressField]: value
                }
            }))
        } else if (name.startsWith('preferences.')) {
            const prefField = name.split('.')[1]
            setFormData(prev => ({
                ...prev,
                preferences: {
                    ...prev.preferences,
                    [prefField]: type === 'checkbox' ? checked : value
                }
            }))
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }))
        }
    }

    const handlePasswordChange = (e) => {
        setPasswordData(prev => ({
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
            const token = localStorage.getItem('authToken')
            
            // Prepare update data - exclude email as it cannot be changed
            const updateData = {
                name: formData.name,
                phone: formData.phone,
                dateOfBirth: formData.dateOfBirth || null,
                gender: formData.gender || '',
                bio: formData.bio || '',
                address: formData.address,
                preferences: {
                    emailNotifications: formData.preferences.emailNotifications,
                    smsNotifications: formData.preferences.smsNotifications
                }
            }

            const response = await axios.put(process.env.REACT_APP_ENDPOINT + '/user/profile', updateData, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })

            if (response.data.code === 200) {
                toast.success('Profile updated successfully!')
                setUserData(response.data.data)
                setIsEditing(false)
                await fetchUserProfile()
            }
        } catch (error) {
            if (error.response?.data?.message) {
                toast.error(error.response.data.message)
            } else {
                toast.error('Failed to update profile')
            }
        }
    }

    const handlePasswordUpdate = async (e) => {
        e.preventDefault()
        
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            toast.error('New password and confirm password do not match')
            return
        }

        if (passwordData.newPassword.length < 6) {
            toast.error('New password must be at least 6 characters long')
            return
        }

        try {
            const token = localStorage.getItem('authToken')
            const response = await axios.put(process.env.REACT_APP_ENDPOINT + '/user/change-password', passwordData, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })

            if (response.data.code === 200) {
                toast.success('Password changed successfully!')
                setPasswordData({
                    currentPassword: '',
                    newPassword: '',
                    confirmPassword: ''
                })
            }
        } catch (error) {
            if (error.response?.data?.message) {
                toast.error(error.response.data.message)
            } else {
                toast.error('Failed to change password')
            }
        }
    }

    const handleLogout = () => {
        localStorage.removeItem('authToken')
        toast.success('Logged out successfully')
        navigate('/Login')
    }

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A'
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        })
    }

    if (loading) {
        return (
            <div className="user-account-loading d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        )
    }

    return (
        <div className="user-account-page">
            <div className="container py-5">
                {/* Header Section */}
                <div className="user-account-header mb-4">
                    <div className="row align-items-center">
                        <div className="col-md-8">
                            <h1 className="account-title">My Account</h1>
                            <p className="account-subtitle">Manage your profile, settings, and preferences</p>
                        </div>
                        <div className="col-md-4 text-end">
                            <button className="btn btn-outline-danger" onClick={handleLogout}>
                                <i className="bi bi-box-arrow-right me-2"></i>
                                Logout
                            </button>
                        </div>
                    </div>
                </div>

                <div className="row">
                    {/* Sidebar */}
                    <div className="col-md-3 mb-4">
                        <div className="account-sidebar">
                            <div className="profile-card text-center p-4 mb-3">
                                <div className="profile-avatar mb-3">
                                    {userData?.profilePicture ? (
                                        <img src={userData.profilePicture} alt="Profile" className="avatar-img" />
                                    ) : (
                                        <i className="bi bi-person-circle"></i>
                                    )}
                                </div>
                                <h5 className="profile-name">{userData?.name || 'User'}</h5>
                                <p className="profile-email text-muted">{userData?.email || ''}</p>
                                {userData?.phone && (
                                    <p className="profile-phone text-muted">
                                        <i className="bi bi-telephone me-2"></i>
                                        {userData.phone}
                                    </p>
                                )}
                            </div>

                            <div className="sidebar-menu">
                                <button 
                                    className={`menu-item ${activeTab === 'profile' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('profile')}
                                >
                                    <i className="bi bi-person me-2"></i>
                                    Profile
                                </button>
                                <button 
                                    className={`menu-item ${activeTab === 'password' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('password')}
                                >
                                    <i className="bi bi-lock me-2"></i>
                                    Change Password
                                </button>
                                <button 
                                    className={`menu-item ${activeTab === 'preferences' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('preferences')}
                                >
                                    <i className="bi bi-gear me-2"></i>
                                    Preferences
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="col-md-9">
                        <div className="account-content">
                            {/* Profile Tab */}
                            {activeTab === 'profile' && (
                                <div className="content-card">
                                    <div className="card-header-custom d-flex justify-content-between align-items-center mb-4">
                                        <h3 className="card-title-custom">Profile Information</h3>
                                        {!isEditing && (
                                            <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
                                                <i className="bi bi-pencil me-2"></i>
                                                Edit Profile
                                            </button>
                                        )}
                                    </div>

                                    {isEditing ? (
                                        <form onSubmit={handleProfileUpdate}>
                                            <div className="row">
                                                <div className="col-md-6 mb-3">
                                                    <label className="form-label">Full Name</label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        name="name"
                                                        value={formData.name}
                                                        onChange={handleInputChange}
                                                        required
                                                    />
                                                </div>
                                                <div className="col-md-6 mb-3">
                                                    <label className="form-label">Email</label>
                                                    <input
                                                        type="email"
                                                        className="form-control"
                                                        name="email"
                                                        value={formData.email}
                                                        onChange={handleInputChange}
                                                        required
                                                        disabled
                                                    />
                                                    <small className="text-muted">Email cannot be changed</small>
                                                </div>
                                                <div className="col-md-6 mb-3">
                                                    <label className="form-label">Phone</label>
                                                    <input
                                                        type="tel"
                                                        className="form-control"
                                                        name="phone"
                                                        value={formData.phone}
                                                        onChange={handleInputChange}
                                                    />
                                                </div>
                                                <div className="col-md-6 mb-3">
                                                    <label className="form-label">Date of Birth</label>
                                                    <input
                                                        type="date"
                                                        className="form-control"
                                                        name="dateOfBirth"
                                                        value={formData.dateOfBirth}
                                                        onChange={handleInputChange}
                                                    />
                                                </div>
                                                <div className="col-md-6 mb-3">
                                                    <label className="form-label">Gender</label>
                                                    <select
                                                        className="form-select"
                                                        name="gender"
                                                        value={formData.gender}
                                                        onChange={handleInputChange}
                                                    >
                                                        <option value="">Select Gender</option>
                                                        <option value="male">Male</option>
                                                        <option value="female">Female</option>
                                                        <option value="other">Other</option>
                                                    </select>
                                                </div>
                                                <div className="col-12 mb-3">
                                                    <label className="form-label">Bio</label>
                                                    <textarea
                                                        className="form-control"
                                                        name="bio"
                                                        rows="4"
                                                        value={formData.bio}
                                                        onChange={handleInputChange}
                                                        maxLength="500"
                                                        placeholder="Tell us about yourself..."
                                                    />
                                                    <small className="text-muted">{formData.bio.length}/500 characters</small>
                                                </div>
                                            </div>

                                            <h5 className="mt-4 mb-3">Address</h5>
                                            <div className="row">
                                                <div className="col-12 mb-3">
                                                    <label className="form-label">Street</label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        name="address.street"
                                                        value={formData.address.street}
                                                        onChange={handleInputChange}
                                                    />
                                                </div>
                                                <div className="col-md-6 mb-3">
                                                    <label className="form-label">City</label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        name="address.city"
                                                        value={formData.address.city}
                                                        onChange={handleInputChange}
                                                    />
                                                </div>
                                                <div className="col-md-6 mb-3">
                                                    <label className="form-label">State</label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        name="address.state"
                                                        value={formData.address.state}
                                                        onChange={handleInputChange}
                                                    />
                                                </div>
                                                <div className="col-md-6 mb-3">
                                                    <label className="form-label">Zip Code</label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        name="address.zipCode"
                                                        value={formData.address.zipCode}
                                                        onChange={handleInputChange}
                                                    />
                                                </div>
                                                <div className="col-md-6 mb-3">
                                                    <label className="form-label">Country</label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        name="address.country"
                                                        value={formData.address.country}
                                                        onChange={handleInputChange}
                                                    />
                                                </div>
                                            </div>

                                            <div className="d-flex gap-2 mt-4">
                                                <button type="submit" className="btn btn-primary">
                                                    <i className="bi bi-check-circle me-2"></i>
                                                    Save Changes
                                                </button>
                                                <button type="button" className="btn btn-secondary" onClick={() => {
                                                    setIsEditing(false)
                                                    fetchUserProfile()
                                                }}>
                                                    Cancel
                                                </button>
                                            </div>
                                        </form>
                                    ) : (
                                        <div className="profile-view">
                                            <div className="row">
                                                <div className="col-md-6 mb-3">
                                                    <label className="info-label">Full Name</label>
                                                    <p className="info-value">{userData?.name || 'N/A'}</p>
                                                </div>
                                                <div className="col-md-6 mb-3">
                                                    <label className="info-label">Email</label>
                                                    <p className="info-value">{userData?.email || 'N/A'}</p>
                                                </div>
                                                <div className="col-md-6 mb-3">
                                                    <label className="info-label">Phone</label>
                                                    <p className="info-value">{userData?.phone || 'N/A'}</p>
                                                </div>
                                                <div className="col-md-6 mb-3">
                                                    <label className="info-label">Date of Birth</label>
                                                    <p className="info-value">{formatDate(userData?.dateOfBirth)}</p>
                                                </div>
                                                <div className="col-md-6 mb-3">
                                                    <label className="info-label">Gender</label>
                                                    <p className="info-value">{userData?.gender ? userData.gender.charAt(0).toUpperCase() + userData.gender.slice(1) : 'N/A'}</p>
                                                </div>
                                                <div className="col-12 mb-3">
                                                    <label className="info-label">Bio</label>
                                                    <p className="info-value">{userData?.bio || 'No bio provided'}</p>
                                                </div>
                                            </div>

                                            {userData?.address && (userData.address.street || userData.address.city) && (
                                                <div className="mt-4">
                                                    <h5 className="mb-3">Address</h5>
                                                    <div className="address-info">
                                                        <p>{userData.address.street}</p>
                                                        <p>{userData.address.city}, {userData.address.state} {userData.address.zipCode}</p>
                                                        <p>{userData.address.country}</p>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Password Tab */}
                            {activeTab === 'password' && (
                                <div className="content-card">
                                    <div className="card-header-custom mb-4">
                                        <h3 className="card-title-custom">Change Password</h3>
                                        <p className="text-muted">Update your password to keep your account secure</p>
                                    </div>

                                    <form onSubmit={handlePasswordUpdate}>
                                        <div className="mb-3">
                                            <label className="form-label">Current Password</label>
                                            <div className="password-input-group">
                                                <input
                                                    type={showPasswords.currentPassword ? 'text' : 'password'}
                                                    className="form-control"
                                                    name="currentPassword"
                                                    value={passwordData.currentPassword}
                                                    onChange={handlePasswordChange}
                                                    required
                                                />
                                                <button
                                                    type="button"
                                                    className="password-toggle-btn"
                                                    onClick={() => togglePasswordVisibility('currentPassword')}
                                                >
                                                    <i className={`bi ${showPasswords.currentPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                                                </button>
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">New Password</label>
                                            <div className="password-input-group">
                                                <input
                                                    type={showPasswords.newPassword ? 'text' : 'password'}
                                                    className="form-control"
                                                    name="newPassword"
                                                    value={passwordData.newPassword}
                                                    onChange={handlePasswordChange}
                                                    required
                                                    minLength="6"
                                                />
                                                <button
                                                    type="button"
                                                    className="password-toggle-btn"
                                                    onClick={() => togglePasswordVisibility('newPassword')}
                                                >
                                                    <i className={`bi ${showPasswords.newPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                                                </button>
                                            </div>
                                            <small className="text-muted">Password must be at least 6 characters long</small>
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">Confirm New Password</label>
                                            <div className="password-input-group">
                                                <input
                                                    type={showPasswords.confirmPassword ? 'text' : 'password'}
                                                    className="form-control"
                                                    name="confirmPassword"
                                                    value={passwordData.confirmPassword}
                                                    onChange={handlePasswordChange}
                                                    required
                                                    minLength="6"
                                                />
                                                <button
                                                    type="button"
                                                    className="password-toggle-btn"
                                                    onClick={() => togglePasswordVisibility('confirmPassword')}
                                                >
                                                    <i className={`bi ${showPasswords.confirmPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                                                </button>
                                            </div>
                                        </div>

                                        <button type="submit" className="btn btn-primary">
                                            <i className="bi bi-key me-2"></i>
                                            Update Password
                                        </button>
                                    </form>
                                </div>
                            )}

                            {/* Preferences Tab */}
                            {activeTab === 'preferences' && (
                                <div className="content-card">
                                    <div className="card-header-custom mb-4">
                                        <h3 className="card-title-custom">Preferences</h3>
                                        <p className="text-muted">Manage your notification preferences</p>
                                    </div>

                                    <form onSubmit={handleProfileUpdate}>
                                        <div className="preferences-section">
                                            <h5 className="mb-3">Notifications</h5>
                                            <div className="form-check mb-3">
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    name="preferences.emailNotifications"
                                                    id="emailNotifications"
                                                    checked={formData.preferences.emailNotifications}
                                                    onChange={handleInputChange}
                                                />
                                                <label className="form-check-label" htmlFor="emailNotifications">
                                                    Email Notifications
                                                </label>
                                                <small className="d-block text-muted">Receive updates and notifications via email</small>
                                            </div>
                                            <div className="form-check mb-3">
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    name="preferences.smsNotifications"
                                                    id="smsNotifications"
                                                    checked={formData.preferences.smsNotifications}
                                                    onChange={handleInputChange}
                                                />
                                                <label className="form-check-label" htmlFor="smsNotifications">
                                                    SMS Notifications
                                                </label>
                                                <small className="d-block text-muted">Receive updates and notifications via SMS</small>
                                            </div>
                                        </div>

                                        <button type="submit" className="btn btn-primary mt-4">
                                            <i className="bi bi-check-circle me-2"></i>
                                            Save Preferences
                                        </button>
                                    </form>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UserAccount

