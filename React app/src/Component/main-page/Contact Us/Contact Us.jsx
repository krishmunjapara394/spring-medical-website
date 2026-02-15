import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import fLogo from '../Home Page/IMG/logo (2).svg'
import { useFormik } from "formik"
import './Contact Us.css'
import { useEffect } from "react"
import AOS from 'aos';
import 'aos/dist/aos.css';
import { initializeAOS } from "../AOS Animation/aosSlice"
import Header from '../Header/Header'
import Footer from '../Footer/Footer'

const ContactUs = () => {
    const aosSettings = useSelector((state) => state.aos.settings);
    const aosInitialized = useSelector((state) => state.aos.initialized);

    const navigate = useNavigate()
    const dispatch = useDispatch()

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

    const formik = useFormik({
        initialValues: {
            email: "",
            name: "",
            number: "",
            message: ""
        },
        validate: (values) => {
            const errors = {}
            if (!values.email) {
                errors.email = "please enter your email"
            }
            if (!values.name) {
                errors.name = "please enter your name"
            }
            if (!values.number) {
                errors.number = "please enter your number"
            }
            if (!values.message) {
                errors.message = "please enter your message"
            }
            return errors
        },
        onSubmit: (values, { resetForm }) => {
            console.log(values)
            let data = JSON.parse(localStorage.getItem('Contact Us')) || []
            localStorage.setItem('Contact Us', JSON.stringify([...data, values]))
            resetForm()
        }
    })

    return (
        <>
            <Header />
            <section className="sec-1">
                <div className="container">
                    <div className="row">
                        <div className="col-12 text-white ps-xl-5 my-5 py-4">
                            <h6 className="ms-xl-5 mb-0" data-aos="fade-left" data-aos-duration="1000">HOME | CONTACT US</h6>
                            <h1 className="ms-xl-5" data-aos="fade-right" data-aos-duration="1000">Contact Us</h1>
                        </div>
                    </div>
                </div>
            </section>
            <section className="contact-sec-2">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-5 col-lg-5">
                            <form method="post" className="form" id="form" onSubmit={formik.handleSubmit}>
                                <label htmlFor="email" className="mt-3 ps-3 contact-label">Email Address</label><br />
                                <input
                                    type="email"
                                    className="mt-2 contact-input"
                                    name="email"
                                    id="email"
                                    value={formik.values.email}
                                    onChange={formik.handleChange}
                                    placeholder="Enter your email address here"
                                /><br />
                                {formik.errors.email && <p id="errorEmail">{formik.errors.email}</p>}

                                <label htmlFor="text" className="mt-3 ps-3 contact-label">First Name</label><br />
                                <input
                                    type="text"
                                    className="mt-2 contact-input"
                                    name="name"
                                    id="name"
                                    value={formik.values.name}
                                    onChange={formik.handleChange}
                                    placeholder="Enter your name here"
                                /><br />
                                {formik.errors.name && <p id="errorName">{formik.errors.name}</p>}

                                <label htmlFor="email" className="mt-3 ps-3 contact-label">Mobile Number</label><br />
                                <input
                                    type="number"
                                    className="mt-2 contact-input"
                                    name="number"
                                    id="number"
                                    value={formik.values.number}
                                    onChange={formik.handleChange}
                                    placeholder="Enter your contact number here"
                                /><br />
                                {formik.errors.number && <p id="errorNumber">{formik.errors.number}</p>}

                                <label htmlFor="email" className="mt-3 ps-3 contact-label">Message</label><br />
                                <textarea
                                    id="message"
                                    className="mt-2 contact-input"
                                    name="message"
                                    value={formik.values.message}
                                    onChange={formik.handleChange}
                                    placeholder="Enter your message here"
                                    style={{ height: "200px" }}>
                                </textarea>
                                {formik.errors.message && <p id="errorMessage">{formik.errors.message}</p>}

                                <div className="text-center mt-2">
                                    <button className="head-btn px-4 rounded-pill py-2 w-100 contact-form-btn" type="submit" data-aos="fade-right" data-aos-duration="1000">Submit <i className="bi bi-arrow-right-short"></i></button>
                                </div>
                            </form>
                        </div>
                        <div className="col-xl-7 col-lg-7 ps-5">
                            <div className="row">
                                <div className="col-xl-12 mt-4">
                                    <h1>Get In Touch With Us!</h1>
                                    <p className="mt-3">Spring Medical Centre is the North Burnaby premier provider of integrated medical services. With an extensive range of services we streamline the healing process for our patients as we offer both a Family Physician, and team of practitioners, all in ONE location.</p>
                                </div>
                                <div className="col-xl-6 col-lg-6 col-md-6 col-sm-6 mt-3">
                                    <h6 className="fw-bold">Address</h6>
                                    <p>Spring Medical Centre<br />
                                        4453 Lougheed Highway<br />
                                        Burnaby, BC<br />
                                        V5C 3Z2
                                    </p>
                                    <h6 className="mt-3 fw-bold">Mail</h6>
                                    <p>info@springmedicalcentre.com</p>
                                    <h6 className="fw-bold mt-4">Office</h6>
                                    <p className="mt-3"><span className="pe-4"><i className="bi bi-telephone-fill"></i></span>604-428-1363</p>
                                    <p><span className="pe-4"><i className="bi bi-phone-vibrate-fill"></i></span>604-428-1366</p>
                                    <h6>Family Doctors</h6>
                                    <p><span className="pe-4"><i className="bi bi-telephone-fill"></i></span>604-428-1363</p>
                                    <p><span className="pe-4"><i className="bi bi-phone-vibrate-fill"></i></span>604-428-1366</p>
                                </div>
                                <div className="col-xl-6 col-lg-6 col-md-6 col-sm-6 mt-3">
                                    <h6 className="fw-bold contact-sec2-h6-1">Spring Medical Centre -<br />
                                        Working Hours:</h6>
                                    <p className="mt-4">Mon: 09:00 am - 05:00 pm</p>
                                    <p>Tue: 08:30 am - 05:00 pm</p>
                                    <p>Wed: 08:30 am - 06:00 pm</p>
                                    <p>Thu: 09:00 am - 06:30 pm</p>
                                    <p>Fri: 09:00 am - 05:00 pm</p>
                                    <p>Sat: 09:00 am - 03:00 pm</p>
                                    <p>Sun: 09:00 am - 3:00 pm</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 contact-sec2-map">
                            <iframe className="rounded-4" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7900.197462692059!2d-123.00705065999095!3d49.26640176133577!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5486772e2c59ea19%3A0x801a10c015d6e5b!2sSpring%20Medical%20Centre%20-%20Burnaby%20Physiotherapy%2C%20Chiropractor%2C%20Massage%20Therapy%20and%20Walk-In%20Doctors!5e0!3m2!1sen!2sin!4v1713595671824!5m2!1sen!2sin" width="100%" height="450" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                        </div>
                    </div>
                </div>
            </section>

            <section className="sec-8">
                <div className="container sec8-1">
                    <div className="row">
                        <div className="col-12 pt-5 pb-5 text-center">
                            <h1 className="fw-bold" data-aos="fade-right" data-aos-duration="1000">Book Appoinment</h1>
                            <p className="pt-4" data-aos="fade-left" data-aos-duration="1000">Our administration and support staff
                                all have exceptional people skills
                                and<br />trained to assist you with all medical enquiries.</p>
                            <button onClick={BookAppointment} className="sec5-btn px-4 rounded-pill py-2 mt-3"
                                data-aos="fade-right" data-aos-duration="1000">Book Appointment <i
                                    className="bi bi-arrow-right-short ps-3"></i></button>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    )
}

export default ContactUs