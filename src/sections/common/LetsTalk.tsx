import React from 'react';
import { Link } from 'react-router';
import letsTalkBg from '../../assets/images/backgrounds/lets-talk-bg.jpg';
const LetsTalk: React.FC = () => {
    return (
        <section className="lets-talk">
            <div className="lets-talk__bg" style={{ backgroundImage: `url(${letsTalkBg})` }}></div>
            <div className="container" >
                <div className="lets-talk__inner">
                    <div className="lets-talk__title">
                        <p>Repair Your Car</p>
                        <h2>Interested?</h2>
                    </div>
                    <div className="lets-talk__btn-boxes">
                        <div className="lets-talk__btn-1">
                            <Link to="/inner/contact" className="thm-btn">
                                Contact Us
                                <span className="fas fa-arrow-right"></span>
                            </Link>
                        </div>
                        <div className="lets-talk__btn-2">
                            {/* <Link to="/inner/car-list-v-1" className="thm-btn">Rent Now<span
                                className="fas fa-arrow-right"></span></Link> */}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LetsTalk;