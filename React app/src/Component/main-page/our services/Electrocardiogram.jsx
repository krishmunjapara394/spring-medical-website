import { useDispatch, useSelector } from "react-redux"
import './Electrocardiogram.css'
import { useNavigate } from "react-router-dom";
import logo from '../Home Page/IMG/logo-2.svg'
import fLogo from '../Home Page/IMG/logo (2).svg'
import { useEffect } from "react";
import { eleSec2Data } from "./AllServicesSlice";
import { navbar1Data } from "../Home Page/HTML/Home-PageSlice";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { initializeAOS } from "../AOS Animation/aosSlice";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

const Electrocardiogram = () => {
    const navbar = useSelector((state) => state.homePage.navbar1)
    const sec2 = useSelector((state) => state.allServicesSlice.eleSec2)
    const aosSettings = useSelector((state) => state.aos.settings);
    const aosInitialized = useSelector((state) => state.aos.initialized);

    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(navbar1Data())
        dispatch(eleSec2Data())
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
    const HerbalTherapy = () => {
        navigate('/HerbalTherapy')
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
            <section className="ele-sec-1">
                <div className="container">
                    <div className="row">
                        <div className="col-12 text-white ps-xl-5 my-5 py-4">
                            <h6 className="ms-xl-5 mb-0" data-aos="fade-left" data-aos-duration="1000">HOME | ELECTROCARDIOGRAM (ECG)</h6>
                            <h1 className="ms-xl-5" data-aos="fade-right" data-aos-duration="1000">Electrocardiogram (ECG)</h1>
                        </div>
                    </div>
                </div>
            </section>
            <section className="p-2 mt-2 ele-sec-2">
                <div className="container">
                    <div className="row">
                        {
                            sec2?.map((a, index) => {
                                return (
                                    <div className="row" key={index}>
                                        <div className="col-lg-6 col-mg-12 text-center pt-4" data-aos="fade-up" data-aos-duration="1000">
                                            <img src={a?.image} alt="" />
                                        </div>
                                        <div className="col-lg-6 col-mg-12 mt-lg-5 p-xl-5 p-md-5 p-sm-1 " data-aos="fade-down" data-aos-duration="1000">
                                            <h1 className="s2p1 fw-bold mt-4">{a?.title}</h1>
                                            <p className="s2p3 mt-4">{a?.details}</p>
                                            <p className="s2p3">{a?.description}</p>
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

export default Electrocardiogram