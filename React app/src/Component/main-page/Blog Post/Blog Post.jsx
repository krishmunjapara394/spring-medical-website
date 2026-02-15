import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import './Blog Post.css'
import fLogo from '../Home Page/IMG/logo (2).svg'
import { useEffect } from "react"
import { firstMainData, mainData, sidebarData } from "./Blog PageSlice"
import AOS from 'aos';
import 'aos/dist/aos.css';
import { initializeAOS } from "../AOS Animation/aosSlice"
import Header from '../Header/Header'
import Footer from '../Footer/Footer'

const BlogPost = () => {
    const sidebar = useSelector((state) => state.blogPost.sidebar)
    const firstMain = useSelector((state) => state.blogPost.firstMain)
    const main = useSelector((state) => state.blogPost.main)
    const aosSettings = useSelector((state) => state.aos.settings);
    const aosInitialized = useSelector((state) => state.aos.initialized);

    const navigate = useNavigate();
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(sidebarData())
        dispatch(firstMainData())
        dispatch(mainData())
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
                            <h6 className="ms-xl-5 mb-0" data-aos="fade-left" data-aos-duration="1000">HOME | Blog Posts</h6>
                            <h1 className="ms-xl-5" data-aos="fade-right" data-aos-duration="1000">Blog Posts</h1>
                        </div>
                    </div>
                </div>
            </section>
            <section className="blog-sec-2">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-9 col-lg-8 col-md-12 blog-sec2-1" id="first-main">
                            {
                                firstMain?.map((a, idx) => {
                                    return (
                                        <div key={idx}>
                                            <div>
                                                <div className="border-bottom border-black pb-5">
                                                    <img data-aos="fade-right" data-aos-duration="1000" src={a?.image} alt="" />
                                                    <div className="row mt-3" data-aos="fade-right" data-aos-duration="1000">
                                                        <div className="col-3">
                                                            <p><i className={a?.details?.nameIcon} />{a?.details?.name}</p>
                                                        </div>
                                                        <div className="col-3">
                                                            <p><i className={a?.details?.dateIcon} />{a?.details?.date}</p>
                                                        </div>
                                                        <div className="col-3">
                                                            <p><i className={a?.details?.timeIcon} />{a?.details?.time}</p>
                                                        </div>
                                                        <div className="col-3">
                                                            <p><i className={a?.details?.commentIcon} />{a?.details?.comment}</p>
                                                        </div>
                                                    </div>
                                                    <h1 className="mt-2 fw-bold" data-aos="fade-right" data-aos-duration="1000">{a?.title}</h1>
                                                    <p className="mt-3" data-aos="fade-right" data-aos-duration="1000">{a?.des}</p>
                                                    <h6 className="mt-3" data-aos="fade-right" data-aos-duration="1000">{a?.read}</h6>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>
                        <div className="col-xl-3 col-lg-4 ps-5 pt-5 blog-sec2-2" data-aos="fade-left" data-aos-duration="1000" id="side-bar">
                            <h2 className="mt-4">Categories</h2>
                            <div className="blog-sec2-3 mt-1">
                                <p>Chiropractor <i className="bi bi-play-fill ms-4 text-end"></i></p>
                                <p>ICBC</p>
                                <p>Naturopathy</p>
                                <p>Physiotherapist</p>
                            </div>
                            <h2 className="mt-1">Recent Posts</h2>
                            <div className="row mt-1 blog-sec2-4">
                                {
                                    sidebar?.map((a, idx) => {
                                        return (
                                            <div className="row" key={idx}>
                                                <div className="col-4">
                                                    <img src={a?.img} alt="" />
                                                </div>
                                                <div className="col-6 pt-1">
                                                    <p><span className="fs-6 fw-bold blog-sec2-span1">{a?.title}</span><br /><span className="sec2-span2">{a?.des}</span></p>
                                                </div>
                                                <div className="col-2 pt-3">
                                                    <i className={a?.icon} />
                                                </div>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                        </div>
                        <div>
                            {
                                main?.map((a, idx) => {
                                    return (
                                        <div className="row" key={idx}>
                                            <div className="col-xl-9 col-lg-8 col-md-12 blog-sec2-1">
                                                <div>
                                                    <div className="border-bottom border-black pt-5 pb-5">
                                                        <img data-aos="fade-right" data-aos-duration="1000" src={a?.image} alt="" />
                                                        <div className="row mt-3" data-aos="fade-right" data-aos-duration="1000">
                                                            <div className="col-3">
                                                                <p><i className={a?.details?.nameIcon} />{a?.details?.name}</p>
                                                            </div>
                                                            <div className="col-3">
                                                                <p><i className={a?.details?.dateIcon} />{a?.details?.date}</p>
                                                            </div>
                                                            <div className="col-3">
                                                                <p><i className={a?.details?.timeIcon} />{a?.details?.time}</p>
                                                            </div>
                                                            <div className="col-3">
                                                                <p><i className={a?.details?.commentIcon} />{a?.details?.comment}</p>
                                                            </div>
                                                        </div>
                                                        <h1 className="mt-2 fw-bold" data-aos="fade-right" data-aos-duration="1000">{a?.title}</h1>
                                                        <p className="mt-3" data-aos="fade-right" data-aos-duration="1000">{a?.des}</p>
                                                        <h6 className="mt-3" data-aos="fade-right" data-aos-duration="1000">{a?.read}</h6>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })
                            }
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

export default BlogPost