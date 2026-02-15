import { useNavigate } from "react-router-dom";
import logo from '../Home Page/IMG/logo-2.svg'
import { useDispatch, useSelector } from "react-redux";
import fLogo from '../Home Page/IMG/logo (2).svg'
import './Traditional Chinese Herbal Therapy.css'
import { traditionalSec1Data } from "./AllServicesSlice";
import { navbar1Data } from "../Home Page/HTML/Home-PageSlice";
import { useEffect } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { initializeAOS } from "../AOS Animation/aosSlice";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

const HerbalTherapy = () => {
    const navbar = useSelector((state) => state.homePage.navbar1)
    const traditionalSec1 = useSelector((state) => state.allServicesSlice.traditionalSec1)
    const aosSettings = useSelector((state) => state.aos.settings);
    const aosInitialized = useSelector((state) => state.aos.initialized);

    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(navbar1Data())
        dispatch(traditionalSec1Data())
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
    const HolterMonitering = () => {
        navigate('/HolterMonitering')
    }
    const Electrocardiogram = () => {
        navigate('/electrocardiogram')
    }
    const BlogPost = () => {
        navigate('/BlogPost')
    }
    const WhySpring = () => {
        navigate('/WhySpring')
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
    const ContactUs = () => {
        navigate('/ContactUs')
    }
    const BookAppointment = () => {
        navigate('/BookAppointment')
    }
    return (

        <>
          
          <Header />
            <section className="sec-1">
                <div className="container">
                    <div className="row">
                        <div className="col-12 text-white ps-xl-5 my-5 py-4">
                            <h6 className="ms-xl-5 mb-0" data-aos="fade-left" data-aos-duration="1000">HOME | Traditional Chinese Herbal Therapy</h6>
                            <h1 className="ms-xl-5 herbal-h1" data-aos="fade-right" data-aos-duration="1000">Traditional Chinese<br /> Herbal Therapy</h1>
                        </div>
                    </div>
                </div>
            </section>

            <section className="p-2 mt-2">
                <div className="container">
                    <div className="row">
                        {
                            traditionalSec1?.map((a, idx) => {
                                return (
                                    <div key={idx}>
                                        {idx % 2 === 0 ?
                                            <div className="row">
                                                <div className="col-lg-6 col-mg-12 text-center pt-4" data-aos="fade-up" data-aos-duration="1000">
                                                    <img src={a?.image} alt="" />
                                                </div>
                                                <div className="col-lg-6 col-mg-12 mt-lg-5 p-5 " data-aos="fade-down" data-aos-duration="1000">
                                                    <h1 className="Holter-s2p1 fw-bold">{a?.title}</h1>
                                                    <p className="Holter-s2p3 mt-4">{a?.details}</p>
                                                    <p className="Holter-s2p3">{a?.description}</p>
                                                </div>
                                            </div>
                                            :
                                            <div className="row">
                                                <div className="col-lg-6 col-mg-12 mt-lg-5 p-5 " data-aos="fade-up" data-aos-duration="1000">
                                                    <h1 className="Holter-s2p1 fw-bold mt-xl-5">{a?.title}</h1>
                                                    <p className="Holter-s2p3 mt-4">{a?.details}</p>
                                                    <p className="Holter-s2p3">{a?.description}</p>
                                                </div>
                                                <div className="col-lg-6 col-mg-12 text-center pt-4" data-aos="fade-down" data-aos-duration="1000">
                                                    <img style={{ width: '100%' }} src={a?.image} alt="" />
                                                </div>
                                            </div>
                                        }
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

export default HerbalTherapy