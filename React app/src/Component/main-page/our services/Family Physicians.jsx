import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom";
import './Family Physicians.css'
import fLogo from '../Home Page/IMG/logo (2).svg'
import { useEffect } from "react";
import { FamilyPhysicianData } from "./AllServicesSlice";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { initializeAOS } from "../AOS Animation/aosSlice";
import Header from '../Header/Header';
import Footer from '../Footer/Footer';


const FamilyPhysicians = () => {

    const sec = useSelector((state) => state.allServicesSlice.FamilyPhysician)
    const aosSettings = useSelector((state) => state.aos.settings);
    const aosInitialized = useSelector((state) => state.aos.initialized);

    const navigate = useNavigate();
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(FamilyPhysicianData())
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
    const Electrocardiogram = () => {
        navigate('/Electrocardiogram')
    }
    const FootOrthotics = () => {
        navigate('/FootOrthotics')
    }
    const OurTeam = () => {
        navigate('/OurTeam')
    }
    const LearnMore = () => {
        navigate('/LearnMore')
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
                            <h6 className="ms-xl-5 mb-0" data-aos="fade-left" data-aos-duration="1000">HOME | Family Physicians</h6>
                            <h1 className="ms-xl-5" data-aos="fade-right" data-aos-duration="1000">Family Physicians</h1>
                        </div>
                    </div>
                </div>
            </section>
            <section className="Family-sec1 p-xl-5 p-lg-5 p-md-2 mt-5">
                <div className="container-fluid text-center w-50">
                    <p className="fs-2 Family-p1" data-aos="fade-right" data-aos-duration="1000">Online Booking Disclaimer</p>
                    <p className="text-white" data-aos="fade-left" data-aos-duration="1000">Please note that you are able to book appointments ONLY with your family physician. Under the appointment list you will see all clinic doctors but you can you only choose you family physician.
                        Thanks for understanding,
                        Spring Medical</p>
                </div>
            </section>
            <section className="p-2 mt-2">
                <div className="container">
                    {
                        sec?.map((sec, idx) => {
                            return (
                                <div key={idx} className="row">
                                    {idx % 2 == 0 ?
                                        <div className="row">
                                            <div className="col-lg-6 col-mg-12 text-center pt-4" data-aos="fade-up" data-aos-duration="1000">
                                                <img src={sec?.image} alt="" />
                                            </div>
                                            <div className="col-lg-6 col-mg-12 p-5" data-aos="fade-down" data-aos-duration="1000">
                                                <p className="Family-s2p1 fw-bold fs-2">{sec?.heading} </p>
                                                <p className="Family-s2p2"> {sec?.p1}</p>
                                                <p className="Family-s2p3">{sec?.p2} </p>
                                                <p className="Family-s2p4">{sec?.p3}</p>
                                                <p className="Family-s2p5">{sec?.p4}</p>
                                                <button onClick={LearnMore} className="head-btn px-4 rounded-pill py-2 mt-5">{sec.lm} <i className="bi bi-arrow-right-short"></i></button>
                                            </div>
                                        </div>
                                        :
                                        <div className="row">
                                            <div className="col-lg-6 col-mg-12 p-5" data-aos="fade-down" data-aos-duration="1000">
                                                <p className="Family-s2p1 fw-bold fs-2">{sec.heading}</p>
                                                <p className="Family-s2p2">{sec.p1}</p>
                                                <p className="Family-s2p3">{sec.p2}
                                                </p>
                                                <button onClick={LearnMore} className="head-btn px-4 rounded-pill py-2 mt-5">{sec.lm} <i className="bi bi-arrow-right-short"></i></button>
                                            </div>
                                            <div className="col-lg-6 col-mg-12 text-center pt-4 yuh" data-aos="fade-up" data-aos-duration="1000">
                                                <img src={sec.image} alt="" />
                                            </div>
                                        </div>
                                    }
                                </div>
                            )
                        })
                    }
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

export default FamilyPhysicians