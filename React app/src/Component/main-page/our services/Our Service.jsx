import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import sec5Img1 from '../Home Page/IMG/Need-Family_dr-3.svg'
import sec5Img2 from '../Home Page/IMG/SpringMedicalCentreExterior_Map.svg'
import fLogo from '../Home Page/IMG/logo (2).svg'
import './Our Service.css'
import { useEffect } from "react";
import { sec6Data, sectionsData } from "./AllServicesSlice";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { initializeAOS } from "../AOS Animation/aosSlice";
import Header from '../Header/Header';
import Footer from '../Footer/Footer';

const OurService = () => {
    const sections = useSelector((state) => state.allServicesSlice.sections)
    const sec6 = useSelector((state) => state.allServicesSlice.sec6)
    const aosSettings = useSelector((state) => state.aos.settings);
    const aosInitialized = useSelector((state) => state.aos.initialized);
    
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(sectionsData())
        dispatch(sec6Data())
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



    const navigate = useNavigate();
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
    const WhySpring = () => {
        navigate('/WhySpring')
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
    const ContactUs = () => {
        navigate('/ContactUs')
    }
    const BookAppointment = () => {
        navigate('/BookAppointment')
    }
    return (
        <>
            <Header />
            <section className="p-2 mt-2">
                {
                    sections?.map((a, idx) => {
                        return (
                            <div key={idx}>
                                {idx % 2 == 0 ?
                                    <div className="container">
                                        <div className="row">
                                            <div className="col-lg-6 col-mg-12 text-center pt-4" data-aos="fade-up" data-aos-duration="1000">
                                                <img src={a?.image} alt="" />
                                            </div>
                                            <div className="col-lg-6 col-mg-12 mt-lg-5 p-5" data-aos="fade-down" data-aos-duration="1000">
                                                <h1 className="Our-s2p1 fw-bold">{a?.heading}</h1>
                                                <p className="Our-s2p3">{a?.description}</p>
                                                {
                                                    a?.heading == 'Holter Monitoring' ?
                                                        <button onClick={HolterMonitering} className="head-btn px-4 rounded-pill py-2 mt-5">{a?.btn} <i className="bi bi-arrow-right-short"></i></button>
                                                        :
                                                        <button onClick={HerbalTherapy} className="head-btn px-4 rounded-pill py-2 mt-5">{a?.btn} <i className="bi bi-arrow-right-short"></i></button>
                                                }

                                            </div>  
                                        </div>
                                    </div>
                                    :
                                    <div className="container">
                                        <div className="row">
                                            <div className="col-lg-6 col-mg-12 mt-lg-5 p-5" data-aos="fade-down" data-aos-duration="1000">
                                                <h1 className="Our-s2p1 fw-bold">{a?.heading} </h1>
                                                <p className="Our-s2p3">{a?.description}</p>
                                                {
                                                    a?.heading == 'Electrocardiogram' ?
                                                        <button onClick={Electrocardiogram} className="head-btn px-4 rounded-pill py-2 mt-5">{a?.btn} <i className="bi bi-arrow-right-short"></i></button>
                                                        :
                                                        <button onClick={Shockwave} className="head-btn px-4 rounded-pill py-2 mt-5">{a?.btn} <i className="bi bi-arrow-right-short"></i></button>
                                                }
                                            </div>
                                            <div className="col-lg-6 col-mg-12 text-center pt-4 Our-yuh" data-aos="fade-up" data-aos-duration="1000">
                                                <img src={a?.image} alt="" />
                                            </div>
                                        </div>

                                    </div>
                                }
                            </div>
                        )
                    })
                }
            </section>
            <section className="sec-5">
                <div className="container">
                    <div className="row">
                        <div className="col-12 sec5-1" data-aos="zoom-in-down" data-aos-duration="1000">
                            <h1>All-In-One Medical Centre</h1>
                        </div>
                        <div className="col-xl-1 mt-5" data-aos="zoom-in-down" data-aos-duration="1000">
                            <img src={sec5Img1} alt="image" />
                        </div>
                        <div className="col-xl-5 mt-5" data-aos="zoom-in-down" data-aos-duration="1000">
                            <p className="fs-5">Spring Medical Centre is the most comprehensive multidisciplinary centre in the
                                lower mainland, where a true sense of a coordinated multidisciplinary team approach to health
                                care is offered. Same-day appointments are typically available.</p>
                        </div>
                        <div className="col-xl-6 mt-5" data-aos="zoom-in-down" data-aos-duration="1000">
                            <p className="fs-5 ps-xl-5">We are dedicated to serving the Brentwood community in the most convenient
                                fashion and are proud to offer such services as: Family medicine, Physiotherapy, Registered
                                Massage Therapy, Acupuncture, chiropractic therapy, Sleep apnea clinic, Hearing Aid Specialist,
                                Registered Dietitian, Registered Counsellor, Active Rehabilitation.</p>
                        </div>
                        <div className="col-xl-6 mt-4 sec5-img" data-aos="zoom-in-right" data-aos-duration="1000">
                            <img src={sec5Img2} alt="image" />
                        </div>
                        <div className="col-xl-6 mt-4" data-aos="zoom-in-down" data-aos-duration="1000">
                            <p className="ps-xl-5 fs-5">We offer on-line appointment requests with specialty services which include
                                cosmetic procedures such as Botox and fillers. In addition, our clinic offers ECG testing,
                                Holter monitoring, Custom made Orthotics, Braces and Compression stockings. We look forward to
                                serving you. Contact us today to find out how our experienced team can help you:</p>
                                <button onClick={OurTeam} className="sec5-btn px-4 rounded-pill py-2 mt-5 ms-xl-5">Find a Doctor <i className="bi bi-arrow-right-short ps-3"></i></button>
                        </div>
                    </div>
                </div>
            </section>
            <section className="sec-6">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-6 col-lg-12 sec5-1" data-aos="fade-right" data-aos-duration="3000">
                            <h1 className="fw-bold">Spring Medical Services</h1>
                        </div>
                        <div className="col-xl-6 col-lg-12" data-aos="fade-down" data-aos-duration="3000">
                            <p className="sec3-p">
                                Our extensive range of services allow us to streamline the healing process<br />
                                for our patients as we offer both a Family Physician, and team of<br />
                                practitioners without having to leave our clinic. Most of our services are<br />
                                covered by extended medical insurance.
                            </p>
                            <div className="row">
                                <div className="col-xl-6">
                                    <button onClick={BookAppointment} className="head-btn px-4 rounded-pill py-2 mt-3 me-xl-5 me-sm-2">Make Appointment <i className="bi bi-arrow-right-short"></i></button>
                                </div>
                                <div className="col-xl-6">
                                    <p className="sec3-span mt-3"><i
                                        className="bi bi-arrow-right-short rounded-circle me-xl-3 sec3-i"></i>Call 604-428-1363
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container text-center mt-5">
                    <div className="row row-cols-lg-5 row-cols-auto d-flex justify-content-center" id="sec6-js">
                        {
                            Array.isArray(sec6) && sec6.map((a, idx) => {
                                return (
                                    <div key={idx} className="col g-3 g-lg-3" data-aos="zoom-in-up" data-aos-duration="1000">
                                        <div className="p-3 bg-white rounded-3 sec3-1">
                                            <img className="pt-4" src={a?.image} alt="img" width="60px" height="80px" />
                                            <h5 className="mt-5">{a?.title}</h5>
                                        </div>
                                    </div>
                                )
                            })
                        }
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

export default OurService