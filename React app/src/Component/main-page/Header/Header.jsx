import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import logo from '../Home Page/IMG/logo-2.svg';
import './Header.css';
import axios from 'axios';

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Authentication state
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [authLoading, setAuthLoading] = useState(true);

    // Profile popover state
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const profileRef = useRef(null);

    // Check authentication status on component mount
    const checkAuthStatus = async () => {
        const token = localStorage.getItem('authToken');
        if (!token) {
            setAuthLoading(false);
            setIsAuthenticated(false);
            return;
        }

        try {
            const response = await axios.get(process.env.REACT_APP_ENDPOINT + '/auth/status', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.data.code === 200) {
                setIsAuthenticated(true);
            } else {
                localStorage.removeItem('authToken');
                setIsAuthenticated(false);
            }
        } catch (error) {
            localStorage.removeItem('authToken');
            setIsAuthenticated(false);
        }
        setAuthLoading(false);
    };

    useEffect(() => {
        checkAuthStatus();
    }, []);

    // Re-check authentication when location changes (after login/logout)
    useEffect(() => {
        checkAuthStatus();
    }, [location.pathname]);

    // Listen for storage changes (login/logout from other tabs/windows)
    useEffect(() => {
        const handleStorageChange = (e) => {
            if (e.key === 'authToken') {
                checkAuthStatus();
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    // Handle click outside to close profile menu
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setShowProfileMenu(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Logout function
    const handleLogout = () => {
        localStorage.removeItem('authToken');
        setIsAuthenticated(false);
        setShowProfileMenu(false);
        navigate('/');
    };

    const handleNavigation = (path) => {
        navigate(path);
    };

    // Function to check if current path matches navigation item
    const isActive = (path) => {
        return location.pathname === path;
    };

    // Function to check if current path is a service page
    const isServiceActive = () => {
        const servicePaths = ['/FamilyPhysicians', '/FootOrthotics', '/OurService', '/ShockwaveTherapy', '/HolterMonitering', '/electrocardiogram', '/HerbalTherapy'];
        return servicePaths.includes(location.pathname);
    };

    // Function to check if current path is the login page
    const isLoginActive = () => {
        return location.pathname === '/Login';
    };

    const navigationHandlers = {
        home: () => navigate('/'),
        whySpring: () => navigate('/WhySpring'),
        familyPhysicians: () => navigate('/FamilyPhysicians'),
        footOrthotics: () => navigate('/FootOrthotics'),
        ourService: () => navigate('/OurService'),
        shockwave: () => navigate('/ShockwaveTherapy'),
        holterMonitering: () => navigate('/HolterMonitering'),
        electrocardiogram: () => navigate('/electrocardiogram'),
        herbalTherapy: () => navigate('/HerbalTherapy'),
        ourTeam: () => navigate('/OurTeam'),
        blogPost: () => navigate('/BlogPost'),
        contactUs: () => navigate('/ContactUs'),
        bookAppointment: () => navigate('/BookAppointment'),
        login: () => navigate('/Login')
    };

    return (
        <>
            {/* COVID Info Bar */}
            <div className="bg-warning text-center " style={{ padding: '0.75rem 0 0.02px 0' }} data-aos="fade-down" data-aos-duration="1000">
                <p className="pt-1">
                    <i className="bi bi-exclamation-circle-fill pe-2 ps-5"></i>
                    COVID-19 information
                    <span className="ps-5 pe-5"> | </span>
                    SPRING MEDICAL COVID-19 SAFETY PLAN
                </p>
            </div>

            {/* Contact Info Bar */}
            <div className="container nav-number">
                <div className="row">
                    <div className="col-4">
                        <div className="row" data-aos="fade-right" data-aos-duration="1000">
                            <div className="col-3 text-end my-3 head-2">
                                <p className="pt-1"><i className="bi bi-telephone-fill" /></p>
                            </div>
                            <div className="col-9 my-3 ps-5">
                                <div className="row border-end head-3">
                                    <div className="col-12 pt-2 head3-1">
                                        <h6>Phone</h6>
                                    </div>
                                    <div className="col-12">
                                        <p>604-428-3263</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-4">
                        <div className="row" data-aos="fade-right" data-aos-duration="1000">
                            <div className="col-3 text-end my-3 head-2">
                                <p className="pt-1"><i className="bi bi-envelope-fill" /></p>
                            </div>
                            <div className="col-9 my-3 ps-5">
                                <div className="row border-end head-3">
                                    <div className="col-12 pt-2 head3-1">
                                        <h6>Email</h6>
                                    </div>
                                    <div className="col-12">
                                        <p>info@springmedicalcentre.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-4">
                        <div className="row" data-aos="fade-right" data-aos-duration="1000">
                            <div className="col-3 text-end my-3 head-2">
                                <p className="pt-1"><i className="bi bi-geo-alt-fill" /></p>
                            </div>
                            <div className="col-9 my-3 ps-5">
                                <div className="row head-3">
                                    <div className="col-12 pt-2 head3-1">
                                        <h6>Address</h6>
                                    </div>
                                    <div className="col-12">
                                        <p>4463 Lougheed Hwy, Burnaby, BC V5C 3Z2</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navigation */}
            <nav className="navbar navbar-expand-lg bg-body-tertiary sticky-top">
                <div className="container">
                    <a className="navbar-brand ps-5" data-aos="fade-right" data-aos-duration="1000" href="#" onClick={navigationHandlers.home}>
                        <img src={logo} alt="Spring Medical Logo" />
                    </a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown"
                        aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNavDropdown">
                        <ul className="navbar-nav ps-5">
                            <li className={`nav-item nav-link ps-xxl-5 text-nowrap ${isActive('/') ? 'text-warning' : 'text-black'}`} style={{ cursor: 'pointer' }} onClick={navigationHandlers.home}>Home</li>
                            <li onClick={navigationHandlers.whySpring} style={{ cursor: 'pointer' }} className={`nav-item nav-link ps-xxl-4 text-nowrap ${isActive('/WhySpring') ? 'text-warning' : 'text-black'}`}>Why Spring</li>
                            <li className="nav-item-1 dropdown ps-xxl-4 pt-2    ">
                                <a className={`nav-link dropdown-toggle text-nowrap ${isServiceActive() ? 'text-warning' : ''}`} href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Our Services
                                </a>
                                <ul className="dropdown-menu">
                                    <li onClick={navigationHandlers.familyPhysicians} style={{ cursor: 'pointer' }} className={`dropdown-item text-nowrap ${isActive('/FamilyPhysicians') ? 'text-warning' : 'text-black'}`}>Family Physicians</li>
                                    <li onClick={navigationHandlers.footOrthotics} style={{ cursor: 'pointer' }} className={`dropdown-item text-nowrap ${isActive('/FootOrthotics') ? 'text-warning' : 'text-black'}`}>Foot Orthotics</li>
                                    <li onClick={navigationHandlers.ourService} style={{ cursor: 'pointer' }} className={`dropdown-item text-nowrap ${isActive('/OurService') ? 'text-warning' : 'text-black'}`}>Our Service</li>
                                    <li onClick={navigationHandlers.shockwave} style={{ cursor: 'pointer' }} className={`dropdown-item text-nowrap ${isActive('/ShockwaveTherapy') ? 'text-warning' : 'text-black'}`}>Shockwave</li>
                                    <li onClick={navigationHandlers.holterMonitering} style={{ cursor: 'pointer' }} className={`dropdown-item text-nowrap ${isActive('/HolterMonitering') ? 'text-warning' : 'text-black'}`}>Holter Monitering</li>
                                    <li onClick={navigationHandlers.electrocardiogram} style={{ cursor: 'pointer' }} className={`dropdown-item text-nowrap ${isActive('/electrocardiogram') ? 'text-warning' : 'text-black'}`}>Electrocardiogram</li>
                                    <li onClick={navigationHandlers.herbalTherapy} style={{ cursor: 'pointer' }} className={`dropdown-item text-nowrap ${isActive('/HerbalTherapy') ? 'text-warning' : 'text-black'}`}>Traditional Chinese Herbal Therapy</li>
                                </ul>
                            </li>
                            <li onClick={navigationHandlers.ourTeam} style={{ cursor: 'pointer' }} className={`nav-item ps-xxl-4 nav-link text-nowrap ${isActive('/OurTeam') ? 'text-warning' : 'text-black'}`}>Our Team</li>
                            <li onClick={navigationHandlers.blogPost} style={{ cursor: 'pointer' }} className={`nav-item nav-link ps-xxl-4 text-nowrap ${isActive('/BlogPost') ? 'text-warning' : 'text-black'}`}>Blog</li>
                            <li onClick={navigationHandlers.contactUs} style={{ cursor: 'pointer' }} className={`nav-item nav-link ps-xxl-4 text-nowrap ${isActive('/ContactUs') ? 'text-warning' : 'text-black'}`}>Contact us</li>
                        </ul>

                        {/* Right side buttons */}
                        <div className="d-flex align-items-center ms-auto">
                            {!authLoading && (
                                <>
                                    {/* Show Book Appointment Button only for authenticated users */}
                                    {isAuthenticated && (
                                        <button
                                            onClick={navigationHandlers.bookAppointment}
                                            className="head-btn px-4 rounded-pill py-2 me-3"
                                            data-aos="fade-left"
                                            data-aos-duration="1000"
                                        >
                                            Book An Appoinment <i className="bi bi-arrow-right-short"></i>
                                        </button>
                                    )}

                                    {/* Profile Icon for authenticated users */}
                                    {isAuthenticated && (
                                        <div className="position-relative" ref={profileRef}>
                                            <button
                                                className="profile-icon-btn"
                                                onClick={() => setShowProfileMenu(!showProfileMenu)}
                                                data-aos="fade-left"
                                                data-aos-duration="1000"
                                            >
                                                <i className="bi bi-person-circle fs-2 text-primary"></i>
                                            </button>

                                            {/* Profile Menu */}
                                            {showProfileMenu && (
                                                <div className="profile-menu">
                                                    <div className="profile-menu-item" onClick={() => {
                                                        setShowProfileMenu(false)
                                                        navigate('/user-account')
                                                    }}>
                                                        <i className="bi bi-person-circle me-2"></i>
                                                        My Account
                                                    </div>
                                                    <div className="profile-menu-item" onClick={handleLogout}>
                                                        <i className="bi bi-box-arrow-right me-2"></i>
                                                        Logout
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* Login Button for non-authenticated users */}
                                    {!isAuthenticated && (
                                        <button
                                            onClick={navigationHandlers.login}
                                            className="head-btn px-4 rounded-pill py-2"
                                            data-aos="fade-left"
                                            data-aos-duration="1000"
                                        >
                                            Login <i className="bi bi-arrow-right-short"></i>
                                        </button>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Header;
