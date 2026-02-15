import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom";
import logo from '../Home Page/IMG/logo-2.svg'
import fLogo from '../Home Page/IMG/logo (2).svg'
import { useEffect } from "react";
import { navbar1Data, sec7_1Data, sec7_2Data } from "../Home Page/HTML/Home-PageSlice";
import { ourTeamapiData } from "./Our TeamSlice";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { initializeAOS } from "../AOS Animation/aosSlice";
import Footer from '../Footer/Footer';
import Header from "../Header/Header";

const OurTeam = () => {
    const navbar = useSelector((state) => state.homePage.navbar1)
    const sec7_1 = useSelector((state) => state.homePage.sec7_1.data)
    const sec7_2 = useSelector((state) => state.homePage.sec7_2.data)
    const sec = useSelector((state) => state.ourTeam.ourTeamapi)
    const aosSettings = useSelector((state) => state.aos.settings);
    const aosInitialized = useSelector((state) => state.aos.initialized);

    const navigate = useNavigate();
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(navbar1Data())
        dispatch(sec7_1Data())
        dispatch(sec7_2Data())
        dispatch(ourTeamapiData())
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
            <section className="sec-7">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-3 sec7-1" id="sec7-js1" data-aos="zoom-in-right" data-aos-duration="1000">
                            {
                                sec7_1?.map((a, idx) => {
                                    return (
                                        <div className="row" key={idx}>
                                            <div className="col-xl-12">
                                                {idx % 2 == 0 ?
                                                    <p>{a?.title}{a?.icon}</p>
                                                    :
                                                    <p>{a?.title}</p>
                                                }
                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>
                        <div className="col-xl-9">
                            <div className="row">
                                <div className="col-12 mt-3 text-center">
                                    <h1 className="fw-bold" data-aos="fade-right" data-aos-duration="1000">Meet Our Doctors</h1>
                                    <p className="mt-3" data-aos="fade-left" data-aos-duration="1000">Our administration and support
                                        staff all have exceptional people skills and
                                        trained<br />to assist you with all medical enquiries.</p>
                                </div>
                                <div className="row">
                                    {
                                        sec7_2?.map((a, idx) => {
                                            return (
                                                <div className="col-xl-4 col-lg-6 g-3">
                                                    <div className="mt-3 py-3 rounded-3 text-center sec7-2" data-aos="zoom-in-up"
                                                        data-aos-duration="1000">
                                                        <img src={a?.img} alt="" />
                                                        <h3>{a?.title}</h3>
                                                        <a href="../our services/Family Physicians.html"><button
                                                            className="px-4 py-2 rounded-2 mt-3 mb-4">{a?.button}</button></a>
                                                    </div>
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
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

export default OurTeam