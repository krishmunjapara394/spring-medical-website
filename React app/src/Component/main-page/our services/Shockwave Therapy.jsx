import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import './Our Services-Shockwave Therapy.css'
import logo from '../Home Page/IMG/logo-2.svg'
import fLogo from '../Home Page/IMG/logo (2).svg'
import { navbar1Data } from "../Home Page/HTML/Home-PageSlice"
import { sectionData, tblData } from "./AllServicesSlice"
import { useEffect } from "react"
import AOS from 'aos';
import 'aos/dist/aos.css';
import { initializeAOS } from "../AOS Animation/aosSlice"
import Header from "../Header/Header"
import Footer from "../Footer/Footer"

const ShockwaveTherapy = () => {
    const navbar = useSelector((state) => state.homePage.navbar1)
    const section = useSelector((state) => state.allServicesSlice.section)
    const tbl = useSelector((state) => state.allServicesSlice.tbl)
    const aosSettings = useSelector((state) => state.aos.settings);
    const aosInitialized = useSelector((state) => state.aos.initialized);

    const navigate = useNavigate()
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(navbar1Data())
        dispatch(sectionData())
        dispatch(tblData())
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
    const HolterMonitering = () => {
        navigate('/HolterMonitering')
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
                            <h6 className="ms-xl-5 mb-0" data-aos="fade-left" data-aos-duration="1000">HOME | SHOCKWAVE THERAPY</h6>
                            <h1 className="ms-xl-5" data-aos="fade-right" data-aos-duration="1000">Shockwave Therapy</h1>
                        </div>
                    </div>
                </div>
            </section>
            <section className="Shockwave-secs-2">
                <div className="container">
                    <div className="row">
                        {
                            section?.map((a, idx) => {
                                return (
                                    <div className="row" key={idx}>
                                        <div className="col-lg-6 text-center">
                                            <img data-aos="fade-down" data-aos-duration="1000" src={a?.image} width="100%" />
                                        </div>
                                        <div className="col-lg-6 p-lg-5" data-aos="fade-up" data-aos-duration="1000">
                                            <h2 className="Shockwave-p1 pb-lg-4">{a?.heading}</h2>
                                            <p className="mt-3 fs-5">{a?.p2}</p>
                                            <p className="mt-2 fs-5">{a?.p3}</p>
                                            <p className="mt-2 fs-5">{a?.p4}</p>
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            </section>
            <section className="mt-5 pt-5">
                <div className="container">
                    <div className="row">
                        <div>
                            <h1 className="Shockwave-p1 ">75%-95% Success Rate</h1>
                            <p className="mt-2">Conditions That Can Be Treated by Shockwave Therapy Benefits:</p>
                        </div>
                        {
                            tbl?.map((a, idx) => {
                                return (
                                    <div className="col-xl-4 col-md-4 col-sm-6 mt-4" key={idx}>
                                        <ul className="ulli">
                                            <li>{a.li1}</li>
                                            <li>{a.li2}</li>
                                            <li>{a.li3}</li>
                                            <li>{a.li4}</li>
                                        </ul>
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

export default ShockwaveTherapy