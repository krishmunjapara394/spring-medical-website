import React from 'react';
import fLogo from '../Home Page/IMG/logo (2).svg';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="py-5 footer mt-5">
            <div className="container">
                <div className="row" id="footer">
                    <div className="col-md-4" data-aos="zoom-in-down" data-aos-duration="1000">
                        <img src={fLogo} alt="Spring Medical Logo" />
                        <p className="mt-4">
                            Spring Medical Centre is the North Burnaby premier provider of integrated medical services. With
                            an extensive range of services we streamline the healing process for our patients as we offer
                            both a Family Physician, and team of practitioners, all in ONE location.
                        </p>
                        <div className="social-icons mt-5">
                            <i className="bi bi-google"></i>
                            <i className="bi bi-instagram"></i>
                            <i className="bi bi-facebook"></i>
                            <i className="bi bi-twitter"></i>
                            <i className="bi bi-linkedin"></i>
                            <i className="bi bi-youtube"></i>
                        </div>
                    </div>
                    <div className="col-md-4" data-aos="zoom-in-down" data-aos-duration="1000">
                        <h5 className="fs-3 mt-3">Contact Us</h5>
                        <ul className="list-unstyled mt-4 foot-1">
                            <li className="mt-2">
                                <i className="bi bi-telephone-fill pe-4"></i> 604-428-3263
                            </li>
                            <li className="mt-2">
                                <i className="bi bi-envelope-fill pe-4"></i> info@springmedicalcentre.com
                            </li>
                            <li className="mt-2">
                                <i className="bi bi-geo-alt-fill pe-4"></i> 4463 Lougheed Hwy, Burnaby, BC V5C 3Z2
                            </li>
                        </ul>
                    </div>
                    <div className="col-md-4" data-aos="zoom-in-down" data-aos-duration="1000">
                        <h5 className="fs-3">Latest News</h5>
                        <ul className="list-unstyled mt-4">
                            <li>Lorem ipsum is simply dummy text of the printing and typesetting industry.</li>
                            <li>Lorem ipsum has been the industry's standard dummy text ever since the 1500s.</li>
                        </ul>
                    </div>
                    <div className="col-12 text-center border-top p-4 mt-5" data-aos="zoom-in-down" data-aos-duration="1000">
                        <p className="small text-light">© Copyright 2023 by Spring Medical Centre. All Rights Reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
