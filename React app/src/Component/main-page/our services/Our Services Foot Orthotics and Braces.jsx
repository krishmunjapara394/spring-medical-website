import { useDispatch, useSelector } from "react-redux"
import logo from '../Home Page/IMG/logo-2.svg'
import './Our Services Foot Orthotics and Braces.css'
import fLogo from '../Home Page/IMG/logo (2).svg'
import { useNavigate } from "react-router-dom"
import { useEffect } from "react"
import { FootOrthoticsData } from "./AllServicesSlice"
import { navbar1Data } from "../Home Page/HTML/Home-PageSlice"
import AOS from 'aos';
import 'aos/dist/aos.css';
import { initializeAOS } from "../AOS Animation/aosSlice"
import Header from "../Header/Header"
import Footer from "../Footer/Footer"

const FootOrthotics = () => {
    const navbar = useSelector((state) => state.homePage.navbar1)
    const sec = useSelector((state) => state.allServicesSlice.FootOrthotics)
    const aosSettings = useSelector((state) => state.aos.settings);
    const aosInitialized = useSelector((state) => state.aos.initialized);

    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(navbar1Data())
        dispatch(FootOrthoticsData())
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
    const Electrocardiogram = () => {
        navigate('/Electrocardiogram')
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
            <section className="Foot-secs-2">
                <div className="container">
                    {
                        sec?.map((sec, idx) => {
                            return (
                                <div key={idx}>
                                    {idx % 2 == 0 ?
                                        <div className="row m-5">
                                            <div className="col-lg-6 text-center">
                                                <img data-aos="fade-down" data-aos-duration="1000" src={sec?.image} alt="" className="" width="100%" />
                                            </div>
                                            <div className="col-lg-6 p-lg-5" data-aos="fade-up" data-aos-duration="1000">
                                                <h2 className="Foot-t1 pb-lg-4">{sec?.heading}</h2>
                                                <p className="Foot-t2">{sec?.p1}</p>
                                                <p>{sec?.p2}</p>
                                                <p>{sec?.p3}</p>
                                            </div>
                                        </div>
                                        :
                                        <div className="row">
                                            <div className="col-lg-6 p-5" data-aos="fade-up" data-aos-duration="1000">
                                                <h2 className="Foot-t1 pb-lg-4">{sec?.heading}</h2>
                                                <p className="Foot-t2"> {sec?.p1}</p>
                                                <p>{sec?.p2} </p>
                                                <p>{sec?.p3} </p>
                                            </div>
                                            <div className="col-lg-6 text-center" data-aos="fade-down" data-aos-duration="1000" >
                                                <img src={sec?.image} alt="" width="100%" />
                                            </div>
                                        </div>
                                    }
                                </div>
                            )
                        })
                    }
                </div>
            </section >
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

export default FootOrthotics