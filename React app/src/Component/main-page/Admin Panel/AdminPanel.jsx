import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaHome, FaUserMd, FaUsers, FaCalendarCheck, FaCog, FaSignOutAlt, FaBars, FaSearch, FaBell } from 'react-icons/fa';
import './AdminPanel.css';

// Import tab components
import Dashboard from './tabs/Dashboard';
import Doctors from './tabs/Doctors';
import Patients from './tabs/Patients';
import Appointments from './tabs/Appointments';
import Settings from './tabs/Settings';

const AdminPanel = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [adminData, setAdminData] = useState(null);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    useEffect(() => {
        // Check if admin is logged in
        const adminToken = localStorage.getItem('adminToken');
        if (!adminToken) {
            toast.error('Please login to access admin panel');
            navigate('/admin-login');
            return;
        }

        // Fetch admin data if needed
        const fetchAdminData = async () => {
            try {
                const token = localStorage.getItem('adminToken');
                const response = await fetch('/api/admin/profile', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                
                if (response.ok) {
                    const data = await response.json();
                    setAdminData(data);
                } else {
                    throw new Error('Failed to fetch admin data');
                }
            } catch (error) {
                console.error('Error fetching admin data:', error);
                toast.error('Error loading admin data');
            }
        };

        fetchAdminData();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        toast.success('Logged out successfully');
        navigate('/admin-login');
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return <Dashboard />;
            case 'doctors':
                return <Doctors />;
            case 'patients':
                return <Patients />;
            case 'appointments':
                return <Appointments />;
            case 'settings':
                return <Settings />;
            default:
                return <Dashboard />;
        }
    };

    return (
        <div className={`admin-panel ${isSidebarCollapsed ? 'collapsed' : ''}`}>
            <nav className="admin-sidebar">
                <div className="sidebar-header">
                    <div className="sidebar-header-top">
                        <button 
                            className="toggle-sidebar" 
                            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                            title={isSidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
                        >
                            <FaBars />
                        </button>
                    </div>
                    {!isSidebarCollapsed && (
                        <div className="admin-profile">
                            <div className="admin-avatar">
                                <span>{adminData?.name?.[0]?.toUpperCase() || 'A'}</span>
                            </div>
                            <h3>{adminData?.name || 'Admin'}</h3>
                        </div>
                    )}
                    {isSidebarCollapsed && (
                        <div className="admin-profile-collapsed">
                            <div className="admin-avatar">
                                <span>{adminData?.name?.[0]?.toUpperCase() || 'A'}</span>
                            </div>
                        </div>
                    )}
                </div>

                <ul className="admin-nav">
                    <li 
                        className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
                        onClick={() => setActiveTab('dashboard')}
                        title="Dashboard"
                    >
                        <FaHome className="nav-icon" />
                        {!isSidebarCollapsed && <span className="nav-label">Dashboard</span>}
                        {isSidebarCollapsed && activeTab === 'dashboard' && <div className="nav-indicator"></div>}
                    </li>
                    <li 
                        className={`nav-item ${activeTab === 'doctors' ? 'active' : ''}`}
                        onClick={() => setActiveTab('doctors')}
                        title="Doctors"
                    >
                        <FaUserMd className="nav-icon" />
                        {!isSidebarCollapsed && <span className="nav-label">Doctors</span>}
                        {isSidebarCollapsed && activeTab === 'doctors' && <div className="nav-indicator"></div>}
                    </li>
                    <li 
                        className={`nav-item ${activeTab === 'patients' ? 'active' : ''}`}
                        onClick={() => setActiveTab('patients')}
                        title="Patients"
                    >
                        <FaUsers className="nav-icon" />
                        {!isSidebarCollapsed && <span className="nav-label">Patients</span>}
                        {isSidebarCollapsed && activeTab === 'patients' && <div className="nav-indicator"></div>}
                    </li>
                    <li 
                        className={`nav-item ${activeTab === 'appointments' ? 'active' : ''}`}
                        onClick={() => setActiveTab('appointments')}
                        title="Appointments"
                    >
                        <FaCalendarCheck className="nav-icon" />
                        {!isSidebarCollapsed && <span className="nav-label">Appointments</span>}
                        {isSidebarCollapsed && activeTab === 'appointments' && <div className="nav-indicator"></div>}
                    </li>
                    <li 
                        className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
                        onClick={() => setActiveTab('settings')}
                        title="Settings"
                    >
                        <FaCog className="nav-icon" />
                        {!isSidebarCollapsed && <span className="nav-label">Settings</span>}
                        {isSidebarCollapsed && activeTab === 'settings' && <div className="nav-indicator"></div>}
                    </li>
                    <li 
                        className="nav-item logout" 
                        onClick={handleLogout}
                        title="Logout"
                    >
                        <FaSignOutAlt className="nav-icon" />
                        {!isSidebarCollapsed && <span className="nav-label">Logout</span>}
                    </li>
                </ul>
            </nav>

            <main className="admin-content">
                <header className="admin-header">
                    <div className="header-content">
                        <h2>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
                        <div className="header-actions">
                            <div className="search-bar">
                                <FaSearch className="search-icon" />
                                <input type="text" placeholder="Search..." className="search-input" />
                            </div>
                            <div className="admin-info">
                                <div className="notifications">
                                    <FaBell className="notification-icon" />
                                    <span className="notification-badge">3</span>
                                </div>
                                <div className="admin-profile-header">
                                    <span className="admin-name">{adminData?.name || 'Admin'}</span>
                                    <div className="header-avatar">
                                        <span>{adminData?.name?.[0]?.toUpperCase() || 'A'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>
                <div className="admin-main-content">
                    {renderTabContent()}
                </div>
            </main>
        </div>
    );
};

export default AdminPanel;
