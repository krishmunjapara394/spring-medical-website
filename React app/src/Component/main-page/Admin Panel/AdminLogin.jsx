import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import { toast } from 'react-toastify'
import axios from 'axios'
import logo from '../Home Page/IMG/logo-2.svg'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { initializeAOS } from '../AOS Animation/aosSlice'
import { useDispatch, useSelector } from 'react-redux'
import './AdminLogin.css'

const AdminLogin = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const aosSettings = useSelector((state) => state.aos.settings)
    const aosInitialized = useSelector((state) => state.aos.initialized)

    useEffect(() => {
        if (!aosInitialized) {
            dispatch(initializeAOS({ duration: 1000, easing: 'ease-in-out' }))
            AOS.init(aosSettings)
        }
    }, [aosInitialized, aosSettings, dispatch])

    useEffect(() => {
        if (aosInitialized) {
            AOS.refresh()
        }
    }, [aosSettings, aosInitialized])

    // Check if admin is already logged in
    useEffect(() => {
        const token = localStorage.getItem('adminToken')
        if (token) {
            navigate('/admin-panel')
        }
    }, [navigate])

    const handleLogin = async (values) => {
        try {
            const response = await axios.post(process.env.REACT_APP_ENDPOINT + '/admin/login', values)
            if (response.data.code === 200) {
                localStorage.setItem('adminToken', response.data.data.token)
                toast.success('Login successful!')
                navigate('/admin-panel')
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Login failed')
        }
    }

    return (
        <div className="admin-login-page">
            <div className="container">
                <div className="row justify-content-center align-items-center">
                    <div className="col-lg-6 col-md-8">
                        <div className="auth-card" data-aos="fade-up" data-aos-duration="1000">
                            {/* Logo */}
                            <div className="text-center mb-4">
                                <img src={logo} alt="Spring Medical Logo" className="auth-logo" />
                                <h2 className="auth-title mt-3">Admin Login</h2>
                                <p className="auth-subtitle">Spring Medical Center</p>
                            </div>

                            {/* Login Form */}
                            <AdminLoginForm onSubmit={handleLogin} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

// Admin Login Form Component
const AdminLoginForm = ({ onSubmit }) => {
    const loginFormik = useFormik({
        initialValues: {
            email: '',
            password: ''
        },
        validate: (values) => {
            const errors = {}
            if (!values.email) {
                errors.email = 'Email is required'
            } else if (!/\S+@\S+\.\S+/.test(values.email)) {
                errors.email = 'Invalid email format'
            }
            if (!values.password) {
                errors.password = 'Password is required'
            }
            return errors
        },
        onSubmit: (values, { setSubmitting }) => {
            onSubmit(values)
            setSubmitting(false)
        }
    })

    return (
        <>
            <form className="auth-form" onSubmit={loginFormik.handleSubmit}>
                <div className={`form-group ${loginFormik.errors.email ? 'has-error' : ''}`}>
                    <input
                        type="email"
                        className="form-control"
                        id="adminEmail"
                        name="email"
                        value={loginFormik.values.email}
                        onChange={loginFormik.handleChange}
                        placeholder="Enter your email"
                    />
                    <label htmlFor="adminEmail" className="form-label">Email Address</label>
                    {loginFormik.errors.email && <p className="error-text">{loginFormik.errors.email}</p>}
                </div>
                <div className={`form-group ${loginFormik.errors.password ? 'has-error' : ''}`}>
                    <input
                        type="password"
                        className="form-control"
                        id="adminPassword"
                        name="password"
                        value={loginFormik.values.password}
                        onChange={loginFormik.handleChange}
                        placeholder="Enter your password"
                    />
                    <label htmlFor="adminPassword" className="form-label">Password</label>
                    {loginFormik.errors.password && <p className="error-text">{loginFormik.errors.password}</p>}
                </div>
                <div className="text-center mt-4 w-100">
                    <button disabled={loginFormik.isSubmitting} className="head-btn px-4 rounded-pill py-3 w-100">
                        {loginFormik.isSubmitting ? 'Logging in...' : 'Login'} <i className="bi bi-arrow-right-short"></i>
                    </button>
                </div>
            </form>

            <div className="admin-login-footer text-center mt-4 pt-4 border-top">
                <p className="mb-2">Don't have an admin account?</p>
                <a href="/admin-register" className="admin-register-link text-decoration-none mb-3 d-block">
                    <i className="bi bi-person-plus me-2"></i>
                    Create Admin Account
                </a>
                <a href="/" className="admin-back-link text-decoration-none">
                    <i className="bi bi-arrow-left me-2"></i>
                    Back to Website
                </a>
            </div>
        </>
    )
}

export default AdminLogin
