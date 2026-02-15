import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import fLogo from '../Home Page/IMG/logo (2).svg'
import { useFormik } from "formik"
import './appointment.css'
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect, useState } from "react"
import { initializeAOS } from "../AOS Animation/aosSlice"
import { toast } from "react-toastify"
import axios from 'axios'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'

const Appointment = () => {
    const aosSettings = useSelector((state) => state.aos.settings);
    const aosInitialized = useSelector((state) => state.aos.initialized);
    const navigate = useNavigate()
    const dispatch = useDispatch()

    // Authentication state
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [authLoading, setAuthLoading] = useState(true)
    const [currentUser, setCurrentUser] = useState(null)

    // Check authentication status on component mount
    const checkAuthStatus = async () => {
        const token = localStorage.getItem('authToken')
        if (!token) {
            setAuthLoading(false)
            // Redirect to login if not authenticated
            navigate('/Login')
            return
        }

        try {
            const response = await axios.get(process.env.REACT_APP_ENDPOINT + '/auth/status', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })

            if (response.data.code === 200) {
                setIsAuthenticated(true)
                setCurrentUser(response.data.data.user)
            } else {
                localStorage.removeItem('authToken')
                setIsAuthenticated(false)
                setCurrentUser(null)
                // Redirect to login if token is invalid
                navigate('/Login')
            }
        } catch (error) {
            localStorage.removeItem('authToken')
            setIsAuthenticated(false)
            setCurrentUser(null)
            // Redirect to login on error
            navigate('/Login')
        }
        setAuthLoading(false)
    }

    useEffect(() => {
        checkAuthStatus()
    }, [])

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


    const HomePage = () => {
        navigate('/')
    }
    const Electrocardiogram = () => {
        navigate('/electrocardiogram')
    }
    const HolterMonitering = () => {
        navigate('/HolterMonitering')
    }
    const HerbalTherapy = () => {
        navigate('/HerbalTherapy')
    }
    const BlogPost = () => {
        navigate('/BlogPost')
    }
    const OurService = () => {
        navigate('/OurService')
    }
    const Shockwave = () => {
        navigate('/ShockwaveTherapy')
    }
    const FamilyPhysicians = () => {
        navigate('/FamilyPhysicians')
    }
    const FootOrthotics = () => {
        navigate('/FootOrthotics')
    }
    const OurTeam = () => {
        navigate('/OurTeam')
    }
    const WhySpring = () => {
        navigate('/WhySpring')
    }
    const ContactUs = () => {
        navigate('/ContactUs')
    }
    const BookAppointment = () => {
        navigate('/BookAppointment')
    }

    const handleLogout = async () => {
        try {
            await axios.post( process.env.REACT_APP_ENDPOINT + '/auth/logout')
        } catch (error) {
            // Ignore logout API errors
        }
        localStorage.removeItem('authToken')
        setIsAuthenticated(false)
        setCurrentUser(null)
        toast.success('Logged out successfully')
        navigate('/Login')
    }

    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            phone: "",
            date: "",
            time: "",
            reason: "",
            gender: "",
            doctor: "",
            insurance: "",
        },
        validate: (values) => {
            const errors = {}
            if (!values.name) {
                errors.name = "please enter your name"
            }
            if (!values.email) {
                errors.email = "please enter your email"
            }
            if (!values.phone) {
                errors.phone = "please enter your phone"
            }
            if (!values.date) {
                errors.date = "please enter your date"
            }
            if (!values.time) {
                errors.time = "please enter your time"
            }
            if (!values.reason) {
                errors.reason = "please enter your reason"
            }
            if (!values.gender) {
                errors.gender = "please enter your gender"
            }
            if (!values.doctor) {
                errors.doctor = "please enter your doctor"
            }
            if (!values.insurance) {
                errors.insurance = "please enter your insurance"
            }
            return errors
        },
        onSubmit: async (values, { resetForm }) => {
            try {
                const token = localStorage.getItem('authToken')
                const response = await axios.post(process.env.REACT_APP_ENDPOINT + '/appointment/book', values, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                })

                if (response.data.code === 201) {
                    toast.success('Appointment booked successfully')
                    resetForm()
                }
            } catch (error) {
                toast.error(error.response?.data?.message || 'Failed to book appointment')
            }
        }
    })

    // Loading state
    if (authLoading) {
        return (
            <div className="d-flex justify-content-center align-items-center min-vh-100">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        )
    }

    return (
        <>
            <Header />

            <div className="container mt-5">
                <div className="row justify-content-center">
                    <div className="col-md-8">
                        <form className="appointment-form" id="form" method="post" onSubmit={formik.handleSubmit}>
                            <h2 className="form-title">Book Appointment</h2>
                            <div className="form-group">
                                <label for="name" className="form-label">Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="name"
                                    name="name"
                                    value={formik.values.name}
                                    onChange={formik.handleChange}
                                    placeholder="Enter your name"
                                />
                                {formik.errors.name && <p id="errorName">{formik.errors.name}</p>}
                            </div>
                            <div className="form-group">
                                <label for="email" className="form-label">Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    id="email"
                                    name="email"
                                    value={formik.values.email}
                                    onChange={formik.handleChange}
                                    placeholder="Enter your email"
                                />
                                {formik.errors.email && <p id="errorEmail">{formik.errors.email}</p>}
                            </div>
                            <div className="form-group">
                                <label for="phone" className="form-label">Phone</label>
                                <input
                                    type="tel"
                                    className="form-control"
                                    id="phone"
                                    name="phone"
                                    value={formik.values.phone}
                                    onChange={formik.handleChange}
                                    placeholder="Enter your phone number"
                                />
                                {formik.errors.phone && <p id="errorPhone">{formik.errors.phone}</p>}
                            </div>
                            <div className="form-group">
                                <label for="date" className="form-label">Date</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    id="date"
                                    name="date"
                                    value={formik.values.date}
                                    onChange={formik.handleChange}
                                />
                                {formik.errors.date && <p id="errorDate">{formik.errors.date}</p>}
                            </div>
                            <div className="form-group">
                                <label for="time" className="form-label">Time</label>
                                <input
                                    type="time"
                                    className="form-control"
                                    id="time"
                                    name="time"
                                    value={formik.values.time}
                                    onChange={formik.handleChange}
                                />
                                {formik.errors.time && <p id="errorTime">{formik.errors.time}</p>}
                            </div>
                            <div className="form-group">
                                <label for="reason" className="form-label">Reason for Appointment</label>
                                <textarea
                                    className="form-control"
                                    id="reason"
                                    rows="3"
                                    name="reason"
                                    value={formik.values.reason}
                                    onChange={formik.handleChange}
                                    placeholder="Enter reason for appointment">
                                </textarea>
                                {formik.errors.reason && <p id="errorReason">{formik.errors.reason}</p>}
                            </div>
                            <div className="form-group">
                                <label for="gender" className="form-label">Gender</label>
                                <select className="form-control" id="gender" name="gender" value={formik.values.gender} onChange={formik.handleChange}>
                                    <option value="" disabled selected>Select your gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                                {formik.errors.gender && <p id="errorGender">{formik.errors.gender}</p>}
                            </div>
                            <div className="form-group">
                                <label className="form-label">Preferred Doctor</label>
                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        type="radio"
                                        name="doctor"
                                        value="Doctor1"
                                        checked={formik.values.doctor === "Doctor1"}
                                        onChange={formik.handleChange}
                                    />
                                    <label className="form-check-label" for="doctor1">
                                    Cardiologist
                                    </label>
                                </div>
                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        type="radio"
                                        name="doctor"
                                        value="Doctor2"
                                        checked={formik.values.doctor === "Doctor2"}
                                        onChange={formik.handleChange}
                                    />
                                    <label className="form-check-label" for="doctor2">
                                    Dermatologist
                                    </label>
                                </div>
                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        type="radio"
                                        name="doctor"
                                        value="Doctor3"
                                        checked={formik.values.doctor === "Doctor3"}
                                        onChange={formik.handleChange}
                                    />
                                    <label className="form-check-label" for="doctor3">
                                    Orthopedic Surgeon
                                    </label>
                                </div>
                                {formik.errors.doctor && <p id="errorDoctor">{formik.errors.doctor}</p>}
                            </div>
                            <div className="form-group">
                                <label className="form-label">Insurance Provider</label>
                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        type="radio"
                                        name="insurance"
                                        value="InsuranceYes"
                                        checked={formik.values.insurance === 'InsuranceYes'}
                                        onChange={formik.handleChange}
                                    />
                                    <label className="form-check-label" for="insuranceYes">
                                        Yes, I have insurance
                                    </label>
                                </div>
                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        type="radio"
                                        name="insurance"
                                        value="InsuranceNo"
                                        checked={formik.values.insurance === 'InsuranceNo'}
                                        onChange={formik.handleChange}
                                    />
                                    <label className="form-check-label" for="insuranceNo">
                                        No, I don't have insurance
                                    </label>
                                </div>
                                {formik.errors.insurance && <p id="errorInsurance">{formik.errors.insurance}</p>}
                            </div>
                            <div className="text-center">
                                <button type="submit" className="head-btn px-4 rounded-pill py-2 px-5">Submit<i className="bi bi-arrow-right-short"></i></button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <section className="sec-8">
                <div className="container sec8-1">
                    <div className="row">
                        <div className="col-12 pt-5 pb-5 text-center">
                            <h1 className="fw-bold" data-aos="fade-right" data-aos-duration="2000">Book Appoinment</h1>
                            <p className="pt-4" data-aos="fade-left" data-aos-duration="2000">Our administration and support staff
                                all have exceptional people skills
                                and<br />trained to assist you with all medical enquiries.</p>
                            <a href="../Book Appoinment/appointment.html"><button className="sec5-btn px-4 rounded-pill py-2 mt-3"
                                data-aos="fade-right" data-aos-duration="2000">Book Appointment <i
                                    className="bi bi-arrow-right-short ps-3"></i></button></a>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    )
}

export default Appointment