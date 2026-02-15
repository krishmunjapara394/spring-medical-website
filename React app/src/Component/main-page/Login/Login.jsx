import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useFormik } from "formik"
import { toast } from "react-toastify"
import axios from 'axios'
import logo from '../Home Page/IMG/logo-2.svg'
import fLogo from '../Home Page/IMG/logo (2).svg'
import AOS from 'aos';
import 'aos/dist/aos.css';
import { initializeAOS } from "../AOS Animation/aosSlice"
import { useDispatch, useSelector } from "react-redux"
import './login.css'
import Footer from '../Footer/Footer'
import Header from "../Header/Header"

const Login = () => {
    const [authMode, setAuthMode] = useState('login') // 'login' or 'register'
    const [isAnimating, setIsAnimating] = useState(false)
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const aosSettings = useSelector((state) => state.aos.settings);
    const aosInitialized = useSelector((state) => state.aos.initialized);

    useEffect(() => {
        if (!aosInitialized) {
            dispatch(initializeAOS({ duration: 1000, easing: 'ease-in-out' }));
            AOS.init(aosSettings);
        }
    }, [aosInitialized, aosSettings, dispatch]);

    useEffect(() => {
        if (aosInitialized) {
            AOS.refresh();
        }
    }, [aosSettings, aosInitialized]);

    // Check if user is already logged in
    useEffect(() => {
        const token = localStorage.getItem('authToken')
        if (token) {
            navigate('/')
        }
    }, [navigate])

    const handleLogin = async (values) => {
        try {
            const response = await axios.post(process.env.REACT_APP_ENDPOINT + '/auth/login', values)
            if (response.data.code === 200) {
                const { token, user } = response.data.data
                localStorage.setItem('authToken', token)
                toast.success('Login successful!')
                navigate('/')
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Login failed')
        }
    }

    const handleRegister = async (values) => {
        try {
            const response = await axios.post(process.env.REACT_APP_ENDPOINT + '/auth/register', values)
            if (response.data.code === 201) {
                const { token, user } = response.data.data
                localStorage.setItem('authToken', token)
                toast.success('Registration successful!')
                navigate('/')
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Registration failed')
        }
    }

    return (
        <>
            {/* COVID Info Bar */}
            <Header />

            {/* Main Login/Register Section */}
            <div className="login-page">
                <div className="container">
                    <div className="row justify-content-center align-items-center">
                        <div className="col-lg-6 col-md-8">
                            <div className="auth-card" data-aos="fade-up" data-aos-duration="1000">
                                {/* Logo */}
                                <div className="text-center mb-4">
                                    <img src={logo} alt="Spring Medical Logo" className="auth-logo" />
                                    <h2 className="auth-title mt-3">Welcome to Spring Medical</h2>
                                    <p className="auth-subtitle">Your health, our priority</p>
                                </div>

                                {/* Auth Tabs */}
                                <div className="auth-tabs" data-mode={authMode}>
                                    <button
                                        type="button"
                                        className={`auth-tab ${authMode === 'login' ? 'active' : ''}`}
                                        onClick={() => setAuthMode('login')}
                                    >
                                        Login
                                    </button>
                                    <button
                                        type="button"
                                        className={`auth-tab ${authMode === 'register' ? 'active' : ''}`}
                                        onClick={() => setAuthMode('register')}
                                    >
                                        Register
                                    </button>
                                </div>

                                {/* Forms */}
                                <div style={{ position: 'relative', minHeight: '300px' }}>
                                    {authMode === 'login' ? (
                                        <LoginForm key="login" onSubmit={handleLogin} />
                                    ) : (
                                        <RegisterForm key="register" onSubmit={handleRegister} />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <Footer />
        </>
    )
}

// Login Form Component
const LoginForm = ({ onSubmit }) => {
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
        <form className="auth-form" onSubmit={loginFormik.handleSubmit}>
            <div className="form-group">
                <input
                    type="email"
                    className="form-control"
                    id="loginEmail"
                    name="email"
                    value={loginFormik.values.email}
                    onChange={loginFormik.handleChange}
                    placeholder="Enter your email"
                />
                <label htmlFor="loginEmail" className="form-label">Email Address</label>
                {loginFormik.errors.email && <p className="error-text">{loginFormik.errors.email}</p>}
            </div>
            <div className="form-group">
                <input
                    type="password"
                    className="form-control"
                    id="loginPassword"
                    name="password"
                    value={loginFormik.values.password}
                    onChange={loginFormik.handleChange}
                    placeholder="Enter your password"
                />
                <label htmlFor="loginPassword" className="form-label">Password</label>
                {loginFormik.errors.password && <p className="error-text">{loginFormik.errors.password}</p>}
            </div>
            <div className="text-center mt-4 w-100 ">
                <button disabled={loginFormik.isSubmitting} className="head-btn px-4 rounded-pill py-3 w-100">
                {loginFormik.isSubmitting ? 'Logging in...' : 'Login'} <i className="bi bi-arrow-right-short"></i>
                </button>
            </div>

        </form>
    )
}

// Register Form Component
const RegisterForm = ({ onSubmit }) => {
    const registerFormik = useFormik({
        initialValues: {
            name: '',
            email: '',
            password: ''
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
            return errors
        },
        onSubmit: (values, { setSubmitting }) => {
            onSubmit(values)
            setSubmitting(false)
        }
    })

    return (
        <form className="auth-form" onSubmit={registerFormik.handleSubmit}>
            <div className="form-group">
                <input
                    type="text"
                    className="form-control"
                    id="registerName"
                    name="name"
                    value={registerFormik.values.name}
                    onChange={registerFormik.handleChange}
                    placeholder="Enter your full name"
                />
                <label htmlFor="registerName" className="form-label">Full Name</label>
                {registerFormik.errors.name && <p className="error-text">{registerFormik.errors.name}</p>}
            </div>
            <div className="form-group">
                <input
                    type="email"
                    className="form-control"
                    id="registerEmail"
                    name="email"
                    value={registerFormik.values.email}
                    onChange={registerFormik.handleChange}
                    placeholder="Enter your email"
                />
                <label htmlFor="registerEmail" className="form-label">Email Address</label>
                {registerFormik.errors.email && <p className="error-text">{registerFormik.errors.email}</p>}
            </div>
            <div className="form-group">
                <input
                    type="password"
                    className="form-control"
                    id="registerPassword"
                    name="password"
                    value={registerFormik.values.password}
                    onChange={registerFormik.handleChange}
                    placeholder="Enter your password (min 6 characters)"
                />
                <label htmlFor="registerPassword" className="form-label">Password</label>
                {registerFormik.errors.password && <p className="error-text">{registerFormik.errors.password}</p>}
            </div>
            <div className="text-center mt-4 w-100">
                <button disabled={registerFormik.isSubmitting} className="head-btn px-4 rounded-pill py-3 w-100">
                {registerFormik.isSubmitting ? 'Registering...' : 'Register'} <i className="bi bi-arrow-right-short"></i>
                </button>
            </div>
        </form>
    )
}

export default Login
