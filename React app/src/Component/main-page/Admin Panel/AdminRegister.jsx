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
import './AdminRegister.css'

const AdminRegister = () => {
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

    const handleRegister = async (values) => {
        try {
            const response = await axios.post(process.env.REACT_APP_ENDPOINT + '/admin/register', {
                name: values.name.trim(),
                email: values.email.trim(),
                password: values.password,
                secretKey: values.secretKey.trim()
            })

            if (response.data.code === 201) {
                toast.success('Admin account created successfully!')
                navigate('/admin-login')
            } else {
                toast.error(response.data.message || 'Registration failed')
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Registration failed. Please try again.')
        }
    }

    return (
        <div className="admin-register-page">
            <div className="container">
                <div className="row justify-content-center align-items-center">
                    <div className="col-lg-6 col-md-8">
                        <div className="auth-card" data-aos="fade-up" data-aos-duration="1000">
                            {/* Logo */}
                            <div className="text-center mb-4">
                                <img src={logo} alt="Spring Medical Logo" className="auth-logo" />
                                <h2 className="auth-title mt-3">Admin Registration</h2>
                                <p className="auth-subtitle">Spring Medical Center</p>
                            </div>

                            {/* Register Form */}
                            <AdminRegisterForm onSubmit={handleRegister} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

// Admin Register Form Component
const AdminRegisterForm = ({ onSubmit }) => {
    const registerFormik = useFormik({
        initialValues: {
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
            secretKey: ''
        },
        validate: (values) => {
            const errors = {}
            if (!values.name) {
                errors.name = 'Name is required'
            }
            if (!values.email) {
                errors.email = 'Email is required'
            } else if (!/\S+@\S+\.\S+/.test(values.email)) {
                errors.email = 'Invalid email format'
            }
            if (!values.password) {
                errors.password = 'Password is required'
            } else if (values.password.length < 6) {
                errors.password = 'Password must be at least 6 characters'
            }
            if (!values.confirmPassword) {
                errors.confirmPassword = 'Please confirm your password'
            } else if (values.password !== values.confirmPassword) {
                errors.confirmPassword = 'Passwords do not match'
            }
            if (!values.secretKey) {
                errors.secretKey = 'Secret key is required'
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
            <form className="auth-form" onSubmit={registerFormik.handleSubmit}>
                <div className={`form-group ${registerFormik.errors.name ? 'has-error' : ''}`}>
                    <input
                        type="text"
                        className="form-control"
                        id="adminRegisterName"
                        name="name"
                        value={registerFormik.values.name}
                        onChange={registerFormik.handleChange}
                        placeholder="Enter your full name"
                    />
                    <label htmlFor="adminRegisterName" className="form-label">Full Name</label>
                    {registerFormik.errors.name && <p className="error-text">{registerFormik.errors.name}</p>}
                </div>
                <div className={`form-group ${registerFormik.errors.email ? 'has-error' : ''}`}>
                    <input
                        type="email"
                        className="form-control"
                        id="adminRegisterEmail"
                        name="email"
                        value={registerFormik.values.email}
                        onChange={registerFormik.handleChange}
                        placeholder="Enter your email"
                    />
                    <label htmlFor="adminRegisterEmail" className="form-label">Email Address</label>
                    {registerFormik.errors.email && <p className="error-text">{registerFormik.errors.email}</p>}
                </div>
                <div className={`form-group ${registerFormik.errors.password ? 'has-error' : ''}`}>
                    <input
                        type="password"
                        className="form-control"
                        id="adminRegisterPassword"
                        name="password"
                        value={registerFormik.values.password}
                        onChange={registerFormik.handleChange}
                        placeholder="Enter your password (min 6 characters)"
                    />
                    <label htmlFor="adminRegisterPassword" className="form-label">Password</label>
                    {registerFormik.errors.password && <p className="error-text">{registerFormik.errors.password}</p>}
                </div>
                <div className={`form-group ${registerFormik.errors.confirmPassword ? 'has-error' : ''}`}>
                    <input
                        type="password"
                        className="form-control"
                        id="adminConfirmPassword"
                        name="confirmPassword"
                        value={registerFormik.values.confirmPassword}
                        onChange={registerFormik.handleChange}
                        placeholder="Confirm your password"
                    />
                    <label htmlFor="adminConfirmPassword" className="form-label">Confirm Password</label>
                    {registerFormik.errors.confirmPassword && <p className="error-text">{registerFormik.errors.confirmPassword}</p>}
                </div>
                <div className={`form-group ${registerFormik.errors.secretKey ? 'has-error' : ''}`}>
                    <input
                        type="password"
                        className="form-control"
                        id="adminSecretKey"
                        name="secretKey"
                        value={registerFormik.values.secretKey}
                        onChange={registerFormik.handleChange}
                        placeholder="Enter admin secret key"
                    />
                    <label htmlFor="adminSecretKey" className="form-label">Secret Key</label>
                    {registerFormik.errors.secretKey && <p className="error-text">{registerFormik.errors.secretKey}</p>}
                    <small className="text-muted" style={{ display: 'block', marginTop: '5px', fontSize: '0.85rem', color: 'var(--color6)' }}>
                        Contact system administrator for the secret key
                    </small>
                </div>
                <div className="text-center mt-4 w-100">
                    <button disabled={registerFormik.isSubmitting} className="head-btn px-4 rounded-pill py-3 w-100">
                        {registerFormik.isSubmitting ? 'Creating Account...' : 'Create Admin Account'} <i className="bi bi-arrow-right-short"></i>
                    </button>
                </div>
            </form>

            <div className="admin-register-footer text-center mt-4 pt-4 border-top">
                <p className="mb-2">Already have an admin account?</p>
                <a href="/admin-login" className="admin-login-link text-decoration-none">
                    <i className="bi bi-box-arrow-in-right me-2"></i>
                    Login to Admin Panel
                </a>
            </div>
        </>
    )
}

export default AdminRegister
