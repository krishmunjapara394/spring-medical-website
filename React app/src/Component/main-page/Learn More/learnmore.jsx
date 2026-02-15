import { useNavigate } from "react-router-dom"
import fLogo from '../Home Page/IMG/logo (2).svg'
import './learnmore.css'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'

const LearnMore = () => {
    const navigate = useNavigate()

    const OurTeam = () => {
        navigate('/OurTeam')
    }
    return (
        <>
            <Header />
            <div id="dr-detail">
                <div className="container mt-5">
                    <div className="row justify-content-center">
                        <div className="col-md-8">
                            <div className="doctor-details">
                                <h2 className="doctor-name mt-4">Dr. John Doe</h2>
                                <p className="doctor-info mt-5">Specialization: Cardiologist</p>
                                <p className="doctor-info">Experience: 15 years</p>
                                <p className="doctor-info">Education: MBBS, MD (Cardiology)</p>
                                <p className="doctor-info">Clinic Address: 123 Medical Center, Street Name, City</p>
                                <p className="doctor-info">Contact: +123-456-7890</p>
                                <p className="doctor-info">Email: john.doe@example.com</p>
                                <p className="doctor-info">Working Hours: Monday to Friday, 9:00 AM - 5:00 PM</p>
                                <h3 className="mt-5">About Dr. John Doe</h3>
                                <p className="doctor-about mt-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed in ante vel mi varius efficitur. Maecenas malesuada, lacus eget consequat consequat, ligula ligula posuere nisi, vel semper orci ipsum a nisi. Nullam euismod nisi ac orci elementum, a feugiat risus fermentum. Fusce vulputate dapibus elit, nec accumsan tortor dignissim id. Suspendisse at tempor odio. Donec suscipit leo et nibh lacinia, vel tincidunt elit dignissim.</p>
                                <button onClick={OurTeam} className="head-btn px-4 rounded-pill py-2 mt-5">Back to Team <i className="bi bi-arrow-right-short"></i></button>
                            </div>
                        </div>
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
                            <button onClick={() => navigate('/BookAppointment')} className="sec5-btn px-4 rounded-pill py-2 mt-3"
                                data-aos="fade-right" data-aos-duration="2000">Book Appointment <i
                                    className="bi bi-arrow-right-short ps-3"></i></button>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    )
}


export default LearnMore